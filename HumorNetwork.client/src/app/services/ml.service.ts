import { inject, Injectable, OnDestroy, signal } from '@angular/core';
import { CatalogIds, ContentId, ContentPair, ContentSuggestion, RankedPair, RecommendationSettings } from '../models/content.model';
import { ModelRepository } from '../repositories/model.repository';
import { isValidSmile } from '../utils/smile-score';
import { LogsService } from './logs.service';
import { DEFAULT_RECOMMENDATIONS, ML_CONFIG as config } from './ml/ml-config';
import { ReactionHistory } from './ml/reaction-history';
import { rankPairs } from './ml/rank-pairs';
import type { ReactionNetwork, Sample } from './ml/reaction-network';

function sameIds(a: readonly ContentId[], b: readonly ContentId[]): boolean {
  return a.length === b.length && a.every((id, i) => id === b[i]);
}

// Losowanie bez zwracania. Najnowsze reakcje zawsze wchodzą do treningu.
function trainingBatch(samples: Sample[], fresh: number): Sample[] {
  const end = Math.min(samples.length, fresh + config.replaySize);
  const batch = samples.slice();
  for (let i = fresh; i < end; i++) {
    const j = i + Math.floor(Math.random() * (batch.length - i));
    [batch[i], batch[j]] = [batch[j], batch[i]];
  }
  return batch.slice(0, end);
}

@Injectable()
export class MlService implements OnDestroy {
  private readonly progress = signal<{
    phase: 'loading' | 'warmup' | 'training' | 'ready' | 'unavailable';
    samples: number;
    pending: number;
    firstTraining?: boolean;
  }>({ phase: 'loading', samples: 0, pending: 0 });
  readonly training = this.progress.asReadonly();
  private readonly logs = inject(LogsService);
  private priorLogCount?: number;
  private readonly models = inject(ModelRepository);
  private network?: ReactionNetwork;
  private trainedThrough?: string;
  private disabled = false;
  private pending = Promise.resolve();

  // Jeden katalog na czas życia scrolla. Kolejka chroni wagi przed równoległym fit/predict.
  private enqueue<T>(work: () => Promise<T>): Promise<T> {
    const next = this.pending.then(work);
    this.pending = next.then(() => undefined, () => undefined);
    return next;
  }

  suggest(ids: CatalogIds, withSound: boolean, settings = DEFAULT_RECOMMENDATIONS): Promise<ContentSuggestion> {
    return this.enqueue(() => this.select(ids, withSound, settings));
  }

  reset(): Promise<void> {
    // Let in-flight fits and checkpoint writes finish before clearing either store.
    return this.enqueue(async () => {
      await this.logs.resetLearningData();
      this.network?.dispose();
      this.network = undefined;
      this.trainedThrough = undefined;
      this.priorLogCount = undefined;
      this.disabled = false;
      this.progress.set({ phase: 'warmup', samples: 0, pending: 0 });
    });
  }

  // Statistics can restore a checkpoint, but never train, sample a suggestion or advance the session.
  private readModel<T>(ids: CatalogIds, signal: AbortSignal,
    read: (history: ReactionHistory, through: string, network: ReactionNetwork) => T | Promise<T>): Promise<T | null> {
    return this.enqueue(async () => {
      await this.logs.ready;
      if (signal.aborted) return null;
      if (this.disabled) throw new Error('Model unavailable');
      const history = new ReactionHistory(ids, this.logs.entries());
      if (history.samples.length < config.warmup) return null;
      const network = await this.loadNetwork(ids, history.samples);
      if (signal.aborted || this.trainedThrough === undefined) return null;
      return read(history, this.trainedThrough, network);
    });
  }

  async bestPairs(ids: CatalogIds, signal: AbortSignal): Promise<RankedPair[]> {
    return await this.readModel(ids, signal, (history, through, network) =>
      rankPairs(history, through, network, signal)) ?? [];
  }

  async predictionsFor(ids: CatalogIds, pairs: ContentPair[], signal: AbortSignal): Promise<(number | null)[]> {
    // Keep the input order, including gaps for media outside the last training run.
    const scores = await this.readModel(ids, signal, (history, through, network) => {
      const trained = history.trainedPairs(pairs, through);
      if (!trained.length) return null;
      const values = network.predict(trained);
      return new Map(trained.map((pair, i) => [pair, values[i]]));
    });
    return pairs.map(pair => {
      const score = scores?.get(pair) ?? null;
      return isValidSmile(score) ? score : null;
    });
  }

  private async select(ids: CatalogIds, withSound: boolean,
    { explorationRate, targetSmile }: RecommendationSettings): Promise<ContentSuggestion> {
    await this.logs.ready;
    // Poprzednią ekspozycję zamykamy przed wywołaniem suggest(). Bieżącej
    // reakcji jeszcze nie ma w historii użytej do uczenia i predykcji.
    const logs = this.logs.entries();
    // MlService żyje od wejścia na scroll do wyjścia. Nowe logi trafiają na początek.
    this.priorLogCount ??= logs.length;
    const history = new ReactionHistory(ids, logs, logs.length - this.priorLogCount);
    const samples = history.samples.length;
    if (samples < config.warmup) {
      this.progress.set({ phase: 'warmup', samples, pending: samples });
    }
    const { strategy, pairs } = history.candidates(withSound, explorationRate);
    let candidates = pairs;
    let predictions: number[] | undefined;
    let weightChanges: number[] | undefined;
    if (!this.disabled && history.samples.length >= config.warmup) {
      try {
        const updated = await this.update(ids, history.samples);
        weightChanges = updated.weightChanges;
        const trained = history.trainedPairs(pairs, this.trainedThrough!);
        if (trained.length) {
          const scores = updated.network.predict(trained);
          if (!scores.every(Number.isFinite)) throw new Error('Invalid network output');
          candidates = trained;
          predictions = scores;
        }
      } catch (error) {
        this.disabled = true;
        console.warn('Using baseline for this scroll session', error);
      }
    }
    if (this.disabled) this.progress.set({ phase: 'unavailable', samples, pending: 0 });
    const scores = predictions ?? candidates.map(pair => history.baseline(pair));
    // Cel wpływa na wybór pary. W logach i treningu pozostają faktyczne prognozy i reakcje.
    const best = targetSmile === null
      ? Math.floor(Math.random() * scores.length)
      : scores.reduce((winner, value, i) =>
        Math.abs(value - targetSmile) < Math.abs(scores[winner] - targetSmile) ? i : winner, 0);
    return {
      ...candidates[best], strategy, predictor: predictions ? 'network' : 'baseline',
      network: predictions ? this.network?.snapshot(candidates[best], weightChanges) : undefined,
      predictedSmile: scores[best], baselineSmile: history.baseline(candidates[best])
    };
  }

  private async loadNetwork(ids: CatalogIds, samples: Sample[]): Promise<ReactionNetwork> {
    if (!this.network) {
      // TensorFlow.js pobieramy po zakończeniu rozgrzewki.
      const { ReactionNetwork } = await import('./ml/reaction-network');
      this.network = new ReactionNetwork(ids);
      try {
        const saved = await this.models.read();
        if (saved?.version === config.modelVersion &&
            sameIds(saved.ids.images, ids.images) && sameIds(saved.ids.sounds, ids.sounds) &&
            samples.some(sample => sample.id === saved.trainedThrough)) {
          this.network.restore(saved.weights);
          this.trainedThrough = saved.trainedThrough;
        }
      } catch (error) {
        console.warn('Could not restore model, training from logs', error);
      }
    }

    return this.network;
  }

  private async update(ids: CatalogIds, samples: Sample[]): Promise<{ network: ReactionNetwork; weightChanges?: number[] }> {
    const network = await this.loadNetwork(ids, samples);
    const last = samples.findIndex(sample => sample.id === this.trainedThrough);
    if (last >= 0 && last < config.updateEvery) {
      this.progress.set({ phase: 'ready', samples: samples.length, pending: last });
      return { network };
    }
    this.progress.set({ phase: 'training', samples: samples.length, pending: 0 });
    const firstTraining = this.trainedThrough === undefined;
    const weightChanges = await network.train(trainingBatch(samples, last < 0 ? samples.length : last));
    this.trainedThrough = samples[0].id;
    this.progress.set({ phase: 'ready', samples: samples.length, pending: 0, firstTraining });
    try {
      await this.models.save({
        version: config.modelVersion, ids, trainedThrough: this.trainedThrough, weights: network.weights()
      });
    } catch (error) {
      console.warn('Could not persist model, continuing in memory', error);
    }
    return { network, weightChanges };
  }

  ngOnDestroy(): void {
    void this.pending.then(() => this.network?.dispose());
  }
}
