import { computed, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ServedContent } from '../../models/content.model';
import { ReactionLogEntry } from '../../models/reaction-log-entry.model';
import { LogsService } from '../../services/logs.service';
import { MlService } from '../../services/ml.service';
import { SmileStateService } from '../../services/smile-state.service';

@Injectable()
export class RunReactionService {
  paused = false;
  private readonly logs = inject(LogsService);
  private readonly ml = inject(MlService);
  private readonly session = signal(0);
  readonly sessionId = this.session.asReadonly();
  private readonly current = signal<{
    content: ServedContent;
    startedAt: string;
    soundPlayed: boolean;
    peakSmile: number | null;
  } | null>(null);

  readonly peakSmile = computed(() => this.current()?.peakSmile ?? null);
  readonly suggestion = computed(() => {
    const active = this.current();
    if (!active || (active.content.sound && !active.soundPlayed)) return null;
    return active.content.suggestion;
  });
  readonly awaitingSound = computed(() => !!this.current()?.content.sound && !this.current()?.soundPlayed);

  constructor() {
    inject(SmileStateService).measurements.pipe(takeUntilDestroyed()).subscribe(score => {
      if (this.paused) return;
      // Okno pomiaru: od załadowania obrazu do Next/wyjścia. Agregacja: maksimum.
      // Nie przenosimy ostatniej klatki poprzedniego obrazu na nową ekspozycję.
      const active = this.current();
      if (active && (active.peakSmile === null || score > active.peakSmile)) {
        this.current.set({ ...active, peakSmile: score });
      }
    });
  }

  async resetModel(): Promise<void> {
    await this.ml.reset();
    // Discard the paused exposure before the old run is destroyed and calls finish().
    this.current.set(null);
    this.paused = false;
    this.session.update(id => id + 1);
  }

  start(content: ServedContent): void {
    this.finish();
    this.current.set({ content, startedAt: new Date().toISOString(), soundPlayed: false, peakSmile: null });
  }

  soundStarted(content: ServedContent): void {
    const active = this.current();
    if (active?.content === content) this.current.set({ ...active, soundPlayed: true });
  }

  finish(): void {
    const active = this.current();
    if (!active) return;
    const { content, startedAt, peakSmile, soundPlayed } = active;
    const suggestion = this.suggestion();
    this.current.set(null);
    const image = content.image;
    const sound = soundPlayed ? content.sound : null;
    // Jeśli przeglądarka zablokowała dźwięk, zachowujemy próbkę samego obrazu.
    // Predykcji dla innej pary nie wolno wliczać do błędu.
    const predictedSmile = suggestion?.predictedSmile ?? null;
    const entry: ReactionLogEntry = {
      id: crypto.randomUUID(),
      imageId: image.id,
      imageUrl: image.url,
      vendorUrl: image.vendorUrl,
      soundId: sound?.id ?? null,
      soundName: sound?.name ?? null,
      soundUrl: sound?.url ?? null,
      startedAt,
      endedAt: new Date().toISOString(),
      peakSmile,
      strategy: content.suggestion.strategy,
      predictor: suggestion?.predictor ?? null,
      baselineSmile: suggestion?.baselineSmile ?? null,
      predictedSmile,
      absoluteError: predictedSmile === null || peakSmile === null ? null : Math.abs(peakSmile - predictedSmile)
    };
    void this.logs.add(entry);
  }
}
