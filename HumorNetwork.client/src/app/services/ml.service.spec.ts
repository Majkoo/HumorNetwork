import { TestBed } from '@angular/core/testing';
import { ReactionLogEntry } from '../models/reaction-log-entry.model';
import { LOCAL_DATABASE, LocalDatabase } from '../repositories/local-database';
import { ModelRepository } from '../repositories/model.repository';
import { LogsService } from './logs.service';
import { MlService } from './ml.service';
import { MAX_SMILE, ML_CONFIG as config } from './ml/ml-config';
import { ReactionHistory } from './ml/reaction-history';
import { rankPairs } from './ml/rank-pairs';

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

  it('queues a reset behind training and starts fresh in memory and on disk', async () => {
    await db.logs.bulkAdd(Array.from({ length: config.warmup }, (_, i) => entry(i, 4)));
    TestBed.configureTestingModule({ providers: [MlService, LogsService, { provide: LOCAL_DATABASE, useValue: db }] });
    const ml = TestBed.inject(MlService);
    const training = ml.suggest(ids, true);
    const reset = ml.reset();
    expect((await training).predictor).toBe('network');
    await reset;
    expect(ml.training()).toEqual({ phase: 'warmup', samples: 0, pending: 0 });
    expect(TestBed.inject(LogsService).entries()).toEqual([]);
    expect(await ml.suggest(ids, true)).toEqual(jasmine.objectContaining({
      predictor: 'baseline', strategy: 'discovery', predictedSmile: 2.5
    }));
    db.close();
    await db.open();
    expect(await db.logs.count()).toBe(0);
    expect(await db.models.get('reaction')).toBeUndefined();
  });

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
    expect(ml.training().firstTraining).toBeTrue();
    const snapshot = first.network!;
    expect(snapshot.weightChanges?.some(change => change !== 0)).toBeTrue();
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
    const signal = new AbortController().signal;
    const [forecast, missing] = await reopened.predictionsFor(ids, [
      { imageId: 'meme', soundId: 0 }, { imageId: 'untrained', soundId: 0 }
    ], signal);
    expect(forecast).toBeCloseTo(first.predictedSmile, 6);
    expect(missing).toBeNull();
    const ranking = await reopened.bestPairs(ids, new AbortController().signal);
    expect(ranking.length).toBe(1);
    expect(ranking[0].seen).toBeTrue();
    expect(ranking[0].predictedSmile).toBeCloseTo(first.predictedSmile, 6);
    expect(save).not.toHaveBeenCalled();
    const next = await reopened.suggest(ids, true);
    expect(next.predictor).toBe('network');
    expect(reopened.training().firstTraining).toBeFalsy();
    expect(next.network?.weightChanges).toBeUndefined();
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
    const updated = await reopened.suggest(ids, true);
    expect(reopened.training().firstTraining).toBeFalse();
    expect(updated.network?.weightChanges).toEqual(updated.network!.outputWeights.map(
      (weight, i) => weight - snapshot.outputWeights[i]));
    expect(save).toHaveBeenCalledTimes(1);
    expect(reopened.training().pending).toBe(0);
    expect((await db.models.get('reaction'))?.trainedThrough).toBe('300');
  });

  it('does not announce first training when fitting fails', async () => {
    const { ReactionNetwork } = await import('./ml/reaction-network');
    spyOn(ReactionNetwork.prototype, 'train').and.rejectWith(new Error('Training failed'));
    spyOn(console, 'warn');
    const ml = create();
    logs.push(...Array.from({ length: config.warmup }, (_, i) => entry(i, 3)));
    await ml.suggest(ids, true);
    expect(ml.training().phase).toBe('unavailable');
    expect(ml.training().firstTraining).toBeFalsy();
  });

  it('does not train or rank random weights when opening Statistics without a checkpoint', async () => {
    const ml = create();
    logs.push(...Array.from({ length: config.warmup }, (_, i) => entry(i, 4)));
    const signal = new AbortController().signal;
    expect(await ml.bestPairs(ids, signal)).toEqual([]);
    expect(await ml.predictionsFor(ids, [{ imageId: 'meme', soundId: 0 }], signal)).toEqual([null]);
    expect(await db.models.count()).toBe(0);
    expect((await ml.suggest(ids, true)).predictor).toBe('network');
  });

  it('scores known matrix inputs in one batch, keeping zero, pending and invalid results distinct', async () => {
    const { ReactionNetwork } = await import('./ml/reaction-network');
    const ml = create();
    const catalog = { images: ['meme', 'cat'], sounds: [0, 1, 2] };
    logs.push(...Array.from({ length: config.warmup }, (_, i) => i % 2
      ? entry(i, 0) : { ...entry(i, 4), imageId: 'cat', soundId: 1 }));
    await ml.suggest(catalog, true);
    logs.unshift({ ...entry(100, 5), soundId: 2 });
    const predict = spyOn(ReactionNetwork.prototype, 'predict').and.returnValue([0, NaN, 4.5]);
    const pairs = [
      { imageId: 'cat', soundId: 0 }, { imageId: 'cat', soundId: 2 },
      { imageId: 'cat', soundId: 1 }, { imageId: 'meme', soundId: 1 }
    ];
    const signal = new AbortController().signal;
    expect(await ml.predictionsFor(catalog, pairs, signal)).toEqual([0, null, null, 4.5]);
    expect(await ml.predictionsFor(catalog, [pairs[1]], signal)).toEqual([null]);
    expect(predict).toHaveBeenCalledOnceWith([pairs[0], pairs[2], pairs[3]]);
  });

  it('selects the nearest predicted score and applies exploration changes on the next request', async () => {
    const { ReactionNetwork } = await import('./ml/reaction-network');
    const scores = new Map([['high', 5], ['near', 4.1], ['low', 1]]);
    spyOn(ReactionNetwork.prototype, 'predict').and.callFake(pairs =>
      pairs.map(pair => scores.get(String(pair.imageId))!));
    const catalog = { images: ['recent', ...scores.keys(), 'new'], sounds: [] };
    for (let i = 0; i < config.imageCooldown; i++) {
      logs.push({ ...entry(i, 2), imageId: 'recent', soundId: null });
    }
    for (const [imageId, score] of scores) {
      logs.push({ ...entry(logs.length, score), imageId, soundId: null });
    }
    const ml = create();
    const known = (targetSmile: number) => ml.suggest(catalog, false, { explorationRate: 0, targetSmile });
    expect((await known(5)).imageId).toBe('high');
    const near = await known(4);
    expect(near.imageId).toBe('near');
    expect(near.predictedSmile).toBe(4.1);
    expect((await known(0)).imageId).toBe('low');
    const random = spyOn(Math, 'random').and.returnValue(0.55);
    expect((await ml.suggest(catalog, false)).imageId).toBe('near');
    random.and.returnValue(0.9);
    expect((await ml.suggest(catalog, false)).imageId).toBe('low');
    const fresh = await ml.suggest(catalog, false, { explorationRate: 1, targetSmile: 4 });
    expect(fresh.imageId).toBe('new');
    expect(fresh.strategy).toBe('exploration');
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

describe('Best pairs', () => {
  it('ranks new and seen combinations of trained media, excluding silence and pending samples', async () => {
    const history = new ReactionHistory({ images: ['meme', 'cat', 'new'], sounds: [0, 1, 2] }, [
      { ...entry(5, 5), imageId: 'new', soundId: 2 },
      { ...entry(4, null), imageId: 'cat' },
      entry(3, 0),
      { ...entry(2, 5), imageId: 'cat', soundId: 1 },
      { ...entry(1, 4), soundId: null }
    ]);
    const scores = await rankPairs(history, '3', {
      predict: pairs => pairs.map(pair => (pair.imageId === 'meme' ? 3 : 1) + Number(pair.soundId))
    }, new AbortController().signal);
    expect(scores).toEqual([
      { imageId: 'meme', soundId: 1, predictedSmile: 4, seen: false },
      { imageId: 'meme', soundId: 0, predictedSmile: 3, seen: true },
      { imageId: 'cat', soundId: 1, predictedSmile: 2, seen: true },
      { imageId: 'cat', soundId: 0, predictedSmile: 1, seen: true }
    ]);
  });

  it('includes the highest predictions even when they arrive in the last batch', async () => {
    const ids = Array.from({ length: 33 }, (_, i) => i);
    const history = new ReactionHistory({ images: ids, sounds: ids },
      ids.map(id => ({ ...entry(id, 3), imageId: id, soundId: id })));
    const predict = jasmine.createSpy('predict').and.callFake((pairs: { imageId: number; soundId: number }[]) =>
      pairs.map(({ imageId, soundId }) => (imageId * 33 + soundId) / 1000));
    const ranking = await rankPairs(history, '0', { predict }, new AbortController().signal);
    expect(predict.calls.count()).toBeGreaterThan(1);
    expect(ranking.length).toBe(10);
    expect(ranking.map(pair => pair.predictedSmile)).toEqual(
      Array.from({ length: 10 }, (_, i) => (1088 - i) / 1000));
  });
});

describe('Image rotation', () => {
  const ids = { images: Array.from({ length: 100 }, (_, i) => i), sounds: [0, 1, 2] };
  const recent = Array.from({ length: config.imageCooldown }, (_, i) => ({ ...entry(i, 2), imageId: i }));
  const favorite = { ...entry(100, 5), imageId: 50, soundId: 1 };

  it('uses the 45% exploration branch for unseen images and still allows a familiar one', () => {
    const history = new ReactionHistory(ids, [...recent, favorite]);
    const random = spyOn(Math, 'random').and.returnValue(0.449);
    const fresh = history.candidates(false);
    expect(fresh.strategy).toBe('exploration');
    expect(fresh.pairs[0].imageId).not.toBe(favorite.imageId);
    random.and.returnValue(0.45);
    expect(history.candidates(false).pairs).toEqual([{ imageId: favorite.imageId, soundId: null }]);
  });

  it('blocks recent images across sessions even with a different sound', () => {
    spyOn(Math, 'random').and.returnValue(0.9);
    const history = new ReactionHistory(ids, [favorite, ...recent.slice(0, -1)], 0);
    expect(history.candidates(true).strategy).toBe('exploration');
  });

  it('counts silent and unmeasured views towards the session limit, but not older sessions', () => {
    const logs = [...recent, { ...favorite, id: 'silent', soundId: null, peakSmile: null }, ...recent, favorite];
    spyOn(Math, 'random').and.returnValue(0.9);
    const capped = new ReactionHistory(ids, logs);
    expect(capped.candidates(true).strategy).toBe('exploration');
    const reopened = new ReactionHistory(ids, logs, 0);
    expect(reopened.candidates(true).pairs).toEqual([{ imageId: favorite.imageId, soundId: 1 }]);
  });

  it('still serves a small exhausted catalog and prefers a new sound pairing', () => {
    const logs = [
      { ...entry(0, null), imageId: 1, soundId: 0 },
      { ...entry(1, null), imageId: 1, soundId: 0 },
      { ...entry(2, null), imageId: 2, soundId: 1 },
      { ...entry(3, null), imageId: 2, soundId: 1 },
      { ...entry(4, null), imageId: 1, soundId: 2 }
    ];
    const history = new ReactionHistory({ images: [1, 2], sounds: ids.sounds }, logs);
    expect(history.candidates(true).pairs).toEqual([{ imageId: 2, soundId: 2 }]);
  });
});
