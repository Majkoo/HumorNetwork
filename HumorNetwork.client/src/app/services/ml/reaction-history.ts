import { CatalogIds, ContentId, ContentPair, ContentSuggestion } from '../../models/content.model';
import { ReactionLogEntry } from '../../models/reaction-log-entry.model';
import { isValidSmile } from '../../utils/smile-score';
import { ML_CONFIG as config, MAX_SMILE } from './ml-config';
import type { Sample } from './reaction-network';

interface Rating {
  sum: number;
  count: number;
}

function record(ratings: Map<ContentId, Rating>, id: ContentId, value: number) {
  const rating = ratings.get(id) ?? { sum: 0, count: 0 };
  rating.sum += value;
  rating.count++;
  ratings.set(id, rating);
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function available(ids: readonly ContentId[], recent: (ContentId | null)[]): ContentId[] {
  const excluded = new Set(recent.slice(0, Math.max(0, ids.length - 1)));
  return ids.filter(id => !excluded.has(id));
}

// Sample distinct positions in the Cartesian product without building the full list of pairs.
function samplePairs(images: ContentId[], sounds: (ContentId | null)[]): ContentPair[] {
  const count = images.length * sounds.length;
  const indices = new Set<number>();
  for (let i = Math.max(0, count - config.candidateCount); i < count; i++) {
    const index = Math.floor(Math.random() * (i + 1));
    indices.add(indices.has(index) ? i : index);
  }
  return Array.from(indices, i => ({
    imageId: images[Math.floor(i / sounds.length)], soundId: sounds[i % sounds.length]
  }));
}

export class ReactionHistory {
  readonly samples: Sample[] = [];
  private readonly images = new Map<ContentId, Rating>();
  private readonly sounds = new Map<ContentId, Rating>();
  private readonly pairs = new Map<ContentId, Set<ContentId | null>>();
  private readonly seenImages = new Set<ContentId>();
  private readonly sessionViews = new Map<ContentId, number>();
  private readonly seenSounds = new Set<ContentId>();
  private total = 0;

  // LogsService returns the newest entries first. Views without a detected face
  // count toward repeat limits but provide no training label.
  constructor(private readonly ids: CatalogIds, private readonly logs: readonly ReactionLogEntry[],
    sessionSize = logs.length) {
    const images = new Set(ids.images);
    const sounds = new Set(ids.sounds);
    for (const [index, { id, imageId, soundId, peakSmile }] of logs.entries()) {
      if (index < sessionSize) this.sessionViews.set(imageId, (this.sessionViews.get(imageId) ?? 0) + 1);
      this.seenImages.add(imageId);
      if (soundId !== null) this.seenSounds.add(soundId);
      const played = this.pairs.get(imageId) ?? new Set<ContentId | null>();
      played.add(soundId);
      this.pairs.set(imageId, played);
      if (!isValidSmile(peakSmile) ||
          !images.has(imageId) || (soundId !== null && !sounds.has(soundId))) continue;
      this.samples.push({ id, imageId, soundId, peakSmile });
      this.total += peakSmile;
      record(this.images, imageId, peakSmile);
      if (soundId !== null) record(this.sounds, soundId, peakSmile);
    }
  }

  baseline(pair: ContentPair): number {
    const mean = this.samples.length ? this.total / this.samples.length : MAX_SMILE / 2;
    const image = this.images.get(pair.imageId);
    const sound = pair.soundId === null ? undefined : this.sounds.get(pair.soundId);
    return (config.priorCount * mean + (image?.sum ?? 0) + (sound?.sum ?? 0)) /
      (config.priorCount + (image?.count ?? 0) + (sound?.count ?? 0));
  }

  // Recent ratings may still be waiting for the next fit(). Avoid predictions from
  // random weights, including the first time the user mutes the sound.
  trainedInputs(trainedThrough: string) {
    const first = this.samples.findIndex(sample => sample.id === trainedThrough);
    const trained = first < 0 ? [] : this.samples.slice(first);
    const images = new Set(trained.map(sample => sample.imageId));
    const sounds = new Set(trained.map(sample => sample.soundId));
    return { images, sounds };
  }

  trainedPairs(pairs: ContentPair[], trainedThrough: string): ContentPair[] {
    const { images, sounds } = this.trainedInputs(trainedThrough);
    return pairs.filter(pair => images.has(pair.imageId) && sounds.has(pair.soundId));
  }

  hasSeen({ imageId, soundId }: ContentPair): boolean {
    return this.pairs.get(imageId)?.has(soundId) ?? false;
  }

  private leastShown(images: ContentId[]): ContentId[] {
    const views = (id: ContentId) => this.sessionViews.get(id) ?? 0;
    const min = images.reduce<number>((lowest, id) => Math.min(lowest, views(id)), Infinity);
    return images.filter(id => views(id) === min);
  }

  candidates(withSound: boolean, explorationRate: number = config.explorationRate):
    { strategy: ContentSuggestion['strategy']; pairs: ContentPair[] } {
    const recentImages = this.logs.slice(0, config.imageCooldown).map(log => log.imageId);
    const recentSounds = this.logs.slice(0, config.soundCooldown).map(log => log.soundId);
    const pool = available(this.ids.images, recentImages);
    const belowLimit = pool.filter(id => (this.sessionViews.get(id) ?? 0) < config.maxImageViewsPerSession);
    const images = belowLimit.length ? belowLimit : this.leastShown(pool);
    const sounds = withSound ? available(this.ids.sounds, recentSounds) : [];
    const discovery = this.samples.length < config.warmup;

    if (!discovery && Math.random() >= explorationRate) {
      const knownImages = images.filter(id => this.images.has(id));
      const knownSounds = sounds.length ? sounds.filter(id => this.sounds.has(id)) : [null];
      if (knownImages.length && knownSounds.length) {
        const pairs = samplePairs(knownImages, knownSounds);
        const novel = pairs.filter(p => !this.hasSeen(p));
        return { strategy: 'exploitation', pairs: novel.length ? novel : pairs };
      }
    }

    const newImages = images.filter(id => !this.seenImages.has(id));
    const imageId = pick(newImages.length ? newImages : this.leastShown(images));
    const newSounds = sounds.filter(id => !this.seenSounds.has(id));
    const unpaired = sounds.filter(id => !this.pairs.get(imageId)?.has(id));
    const soundPool = newSounds.length ? newSounds : unpaired.length ? unpaired : sounds;
    return {
      strategy: discovery ? 'discovery' : 'exploration',
      pairs: [{ imageId, soundId: soundPool.length ? pick(soundPool) : null }]
    };
  }
}
