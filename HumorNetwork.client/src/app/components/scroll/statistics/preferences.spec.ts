import { ReactionLogEntry } from '../../../models/reaction-log-entry.model';
import { historicalMatches, pairHistory, preferences, soundLabel } from './preferences';

describe('Measured preferences', () => {
  const entry: ReactionLogEntry = {
    id: 'a', imageId: 1, imageUrl: 'a.jpg', vendorUrl: null, soundId: 0, soundName: 'Huh?',
    soundUrl: 'huh.mp3', startedAt: '', endedAt: '', peakSmile: 4, predictedSmile: 5
  };

  it('counts valid reactions, including zero, and aggregates sounds separately from images', () => {
    const stats = preferences([
      entry, { ...entry, peakSmile: 0, soundId: null },
      { ...entry, imageId: 2, peakSmile: 5, soundId: 42, soundName: 'Boom' },
      { ...entry, imageId: 2, peakSmile: 2 },
      ...[null, -1, 5.1, NaN, Infinity].map(peakSmile => ({ ...entry, peakSmile }))
    ]);
    expect(stats.count).toBe(4);
    expect(stats.average).toBe(2.75);
    expect(stats.images.map(s => [s.id, s.average, s.count])).toEqual([[2, 3.5, 2], [1, 2, 2]]);
    expect(stats.sounds.map(s => [s.id, s.average, s.count])).toEqual([[42, 5, 1], [0, 3, 2]]);
  });

  it('prefers more observations when averages tie and falls back to the sound ID', () => {
    const stats = preferences([{ ...entry, soundId: 1, soundName: null }, entry, entry]);
    expect(stats.sounds.map(s => s.label)).toEqual(['Huh?', '#1']);
    expect(soundLabel(102777, '102777-vine-boom-sound-effect_KT89XIq')).toBe('Vine boom');
    expect(soundLabel(0, 'DJ Stop')).toBe('DJ Stop');
  });

  it('ranks repeated strong smiles above a single five without hiding it or changing measured averages', () => {
    const once = { ...entry, imageId: 2, soundId: 2, peakSmile: 5 };
    const weak = { ...entry, imageId: 3, soundId: 3, peakSmile: 2 };
    const stats = preferences([
      once, { ...once, peakSmile: null }, entry, entry,
      ...Array.from({ length: 20 }, () => weak)
    ]);

    expect(stats.images.map(s => [s.id, s.average, s.count])).toEqual([[1, 4, 2], [2, 5, 1], [3, 2, 20]]);
    expect(stats.sounds.map(s => [s.id, s.average, s.count])).toEqual([[0, 4, 2], [2, 5, 1], [3, 2, 20]]);
  });

  it('still ranks a short history of single reactions by smile strength', () => {
    const stats = preferences([entry, { ...entry, imageId: 2, soundId: 2, peakSmile: 5 }]);
    expect(stats.images.map(s => s.id)).toEqual([2, 1]);
    expect(stats.sounds.map(s => s.id)).toEqual([2, 0]);
  });

  it('ranks exact historical pairs by repeated measured smiles, including a measured zero', () => {
    const matches = historicalMatches([
      { ...entry, peakSmile: 3, predictedSmile: 0 },
      { ...entry, peakSmile: 5, predictedSmile: 0 },
      { ...entry, soundId: 2, peakSmile: 5 },
      { ...entry, imageId: 2, peakSmile: 0 },
      { ...entry, imageId: 2, soundId: 2, peakSmile: null },
      { ...entry, soundId: null, peakSmile: 5 },
      { ...entry, peakSmile: NaN }
    ]);
    expect(matches.map(pair => [pair.image.id, pair.sound.id, pair.average, pair.count])).toEqual([
      [1, 0, 4, 2], [1, 2, 5, 1], [2, 0, 0, 1]
    ]);
  });

  it('keeps only the ten best measured pairs, even when the strongest reactions come last', () => {
    const matches = historicalMatches(Array.from({ length: 12 }, (_, i) =>
      ({ ...entry, imageId: i, peakSmile: i / 3 })));
    expect(matches.map(pair => pair.image.id)).toEqual([11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
  });

  it('distinguishes exact replays from reactions to the same media in other combinations', () => {
    const pair = {
      image: { id: 1, url: 'a.jpg', vendorUrl: null },
      sound: { id: 0, url: 'huh.mp3', name: 'Huh?' }
    };
    const others = [{ ...entry, imageId: 2, peakSmile: 1 }, { ...entry, soundId: 2, peakSmile: 3 }];
    expect(pairHistory(others, pair).seen).toBeFalse();
    const unmeasured = pairHistory([...others, { ...entry, peakSmile: null }], pair);
    expect(unmeasured.seen).toBeTrue();
    expect(unmeasured.average).toBeNull();
    const stats = pairHistory([...others, entry, { ...entry, peakSmile: 0 }], pair);
    expect(stats.average).toBe(2);
    expect(stats.count).toBe(2);
    expect(stats.image?.average).toBe(3);
    expect(stats.sound?.average).toBe(1);
  });
});
