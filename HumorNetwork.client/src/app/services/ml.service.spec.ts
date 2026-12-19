import { TestBed } from '@angular/core/testing';
import { ReactionLogEntry } from '../models/reaction-log-entry.model';
import { LOCAL_DATABASE, LocalDatabase } from '../repositories/local-database';
import { ModelRepository } from '../repositories/model.repository';
import { LogsService } from './logs.service';
import { MlService } from './ml.service';
import { MAX_SMILE, ML_CONFIG as config } from './ml/ml-config';
import { ReactionHistory } from './ml/reaction-history';

function entry(i: number, peakSmile: number | null): ReactionLogEntry {
  return {
    id: String(i), imageId: 'meme', soundId: 0, imageUrl: 'a.jpg', vendorUrl: null,
    soundUrl: 'a.mp3', soundName: 'a', startedAt: '', endedAt: '', peakSmile
  };
}

describe('MlService', () => {
  const ids = { images: ['meme'], sounds: [0] };
  let logs: ReactionLogEntry[];
  let db: LocalDatabase;

  function create() {
    TestBed.configureTestingModule({
      providers: [
        MlService,
        { provide: LOCAL_DATABASE, useValue: db },
        { provide: LogsService, useValue: { entries: () => logs, ready: Promise.resolve() } }
      ]
    });
    return TestBed.inject(MlService);
  }

  beforeEach(() => {
    db = new LocalDatabase('humorNetwork-ml-test');
    logs = [];
  });

  afterEach(() => db.delete());

  it('distinguishes no measurement from zero and excludes obsolete IDs', async () => {
    const ml = create();
    logs.push(...Array.from({ length: config.warmup }, (_, i) => entry(i, null)));
    logs.push(entry(100, 0), { ...entry(101, 5), imageId: 'removed' });
    const suggestion = await ml.suggest(ids, false);
    expect(suggestion).toEqual(jasmine.objectContaining({
      imageId: 'meme', soundId: null, predictedSmile: 0, predictor: 'baseline', strategy: 'discovery'
    }));
    expect(suggestion.network).toBeUndefined();
    expect(ml.training()).toEqual({ phase: 'warmup', samples: 1, pending: 1 });
    expect(await db.models.count()).toBe(0);
  });

  it('trains a real network, restores predictions and updates only after enough new measurements', async () => {
    const ml = create();
    logs.push(...Array.from({ length: config.warmup }, (_, i) => entry(i, 4)));
    const first = await ml.suggest(ids, true);
    expect(first.predictor).toBe('network');
    const snapshot = first.network!;
    const products = snapshot.image.map((v, i) => v * snapshot.sound[i]);
    const logit = [...snapshot.image, ...snapshot.sound, ...products].reduce(
      (sum, v, i) => sum + v * snapshot.outputWeights[i], snapshot.bias);
    expect(MAX_SMILE / (1 + Math.exp(-logit))).toBeCloseTo(first.predictedSmile, 5);
    expect(first.predictedSmile).toBeGreaterThanOrEqual(0);
    expect(first.predictedSmile).toBeLessThanOrEqual(5);
    expect((await db.models.get('reaction'))?.trainedThrough).toBe('0');

    TestBed.resetTestingModule();
    const reopened = create();
    const save = spyOn(TestBed.inject(ModelRepository), 'save').and.callThrough();
    const next = await reopened.suggest(ids, true);
    expect(next.predictor).toBe('network');
    expect(next.predictedSmile).toBeCloseTo(first.predictedSmile, 6);
    // The silence embedding has never been trained.
    const silent = await reopened.suggest(ids, false);
    expect(silent.predictor).toBe('baseline');
    expect(silent.network).toBeUndefined();
    logs.unshift(entry(200, null));
    for (let i = 1; i < config.updateEvery; i++) logs.unshift(entry(200 + i, 0));
    await reopened.suggest(ids, true);
    expect(save).not.toHaveBeenCalled();
    expect(reopened.training().pending).toBe(config.updateEvery - 1);
    logs.unshift(entry(300, 0));
    await reopened.suggest(ids, true);
    expect(save).toHaveBeenCalledTimes(1);
    expect(reopened.training().pending).toBe(0);
    expect((await db.models.get('reaction'))?.trainedThrough).toBe('300');
  });

  it('learns different reactions to two sounds with the same image and releases tensors', async () => {
    const { ReactionNetwork } = await import('./ml/reaction-network');
    const tf = await import('@tensorflow/tfjs-core');
    const before = tf.memory().numTensors;
    const network = new ReactionNetwork({
      images: Array.from({ length: 1911 }, (_, i) => i),
      sounds: Array.from({ length: 246 }, (_, i) => i)
    });
    const pairs = [{ imageId: 50, soundId: 0 }, { imageId: 50, soundId: 245 }];
    try {
      await network.train(Array.from({ length: 64 }, (_, i) => ({
        ...pairs[i % 2], id: String(i), peakSmile: i % 2 ? 5 : 0
      })));
      const [low, high] = network.predict(pairs);
      network.snapshot(pairs[0]);
      network.snapshot(pairs[1]);
      expect(high).toBeGreaterThan(low);
    } finally {
      network.dispose();
    }
    expect(tf.memory().numTensors).toBe(before);
  });

  it('explores unseen items and avoids recently shown images even without measurements', () => {
    const history = new ReactionHistory({ images: ['meme', 2], sounds: [0, 'new'] }, [entry(0, null)]);
    expect(history.candidates(true).pairs).toEqual([{ imageId: 2, soundId: 'new' }]);
  });

  it('chooses a new combination of rated items when exploiting', () => {
    const recent = Array.from({ length: config.warmup }, (_, i) => entry(i, 2));
    recent.push({ ...entry(30, 4), imageId: 'other', soundId: 1 });
    // Recent image and sound are excluded, so only one fresh combination remains.
    recent.push({ ...entry(31, 5), imageId: 'meme', soundId: 2 });
    const history = new ReactionHistory({ images: ['meme', 'other'], sounds: [0, 1, 2] }, recent);
    spyOn(Math, 'random').and.returnValue(0.9);
    const selection = history.candidates(true);
    expect(selection.strategy).toBe('exploitation');
    expect(selection.pairs.every(p => p.imageId === 'other' && p.soundId === 2)).toBeTrue();
  });
});
