import { ReactionLogEntry } from '../../../models/reaction-log-entry.model';
import { preferences, soundLabel } from './preferences';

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
});
