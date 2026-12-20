import { ContentId, HistoricalMatch, PairMedia } from '../../../models/content.model';
import { ReactionLogEntry } from '../../../models/reaction-log-entry.model';
import { isValidSmile } from '../../../utils/smile-score';

interface Measurements {
  count: number;
  total: number;
}

interface Rating extends Measurements {
  id: ContentId;
  label: string;
  thumbnail?: string;
}

export type MeasuredRating = Rating & { average: number };

export function pairHistory(logs: readonly ReactionLogEntry[], pair: PairMedia) {
  const other: ReactionLogEntry[] = [];
  let seen = false;
  let count = 0;
  let total = 0;
  for (const log of logs) {
    const image = log.imageId === pair.image.id;
    const sound = log.soundId === pair.sound.id;
    if (image && sound) {
      seen = true;
      if (isValidSmile(log.peakSmile)) {
        count++;
        total += log.peakSmile;
      }
    } else if (image || sound) {
      other.push(log);
    }
  }
  const { images, sounds } = preferences(other);
  return {
    seen, count, average: count ? total / count : null,
    image: images.find(item => item.id === pair.image.id),
    sound: sounds.find(item => item.id === pair.sound.id)
  };
}

// The CDN often uses a filename (ID, slug and upload suffix) as the display name.
export function soundLabel(id: ContentId, name: string | null): string {
  if (!name?.trim()) return '#' + id;
  const prefix = id + '-';
  if (!name.startsWith(prefix)) return name;
  const label = name.slice(prefix.length)
    .replace(/_[A-Za-z0-9]{7}$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/ (?:mp3cut|sound effect)(?: hd)?$/i, '')
    .trim();
  return label ? label[0].toUpperCase() + label.slice(1) : '#' + id;
}

function record(items: Map<ContentId, Rating>, id: ContentId, score: number, label: string, thumbnail?: string) {
  const item = items.get(id) ?? { id, label, thumbnail, count: 0, total: 0 };
  item.count++;
  item.total += score;
  items.set(id, item);
}

// Weight the average by n / (n + 1) for ordering only. One reaction carries
// half the weight, four carry 80%, and extra observations have diminishing impact.
function rankingScore({ total, count }: Measurements): number {
  return total / (count + 1);
}

function ranked<T extends Measurements>(items: Map<ContentId, T>) {
  return Array.from(items.values(), item => ({ ...item, average: item.total / item.count }))
    .sort((a, b) => rankingScore(b) - rankingScore(a) || b.count - a.count);
}

export function historicalMatches(logs: readonly ReactionLogEntry[]): HistoricalMatch[] {
  const pairs = new Map<ContentId, Measurements & Pick<HistoricalMatch, 'image' | 'sound'>>();
  for (const { imageId, imageUrl, soundId, soundName, peakSmile } of logs) {
    if (soundId == null || !isValidSmile(peakSmile)) continue;
    // Keep numeric and string IDs distinct, including IDs containing separators.
    const key = JSON.stringify([imageId, soundId]);
    let pair = pairs.get(key);
    if (!pair) {
      pair = { image: { id: imageId, url: imageUrl }, sound: { id: soundId, name: soundName }, count: 0, total: 0 };
      pairs.set(key, pair);
    }
    pair.count++;
    pair.total += peakSmile;
  }
  return ranked(pairs).slice(0, 10);
}

// Keep measured history available even when the catalog or the model is offline.
export function preferences(logs: readonly ReactionLogEntry[]) {
  const images = new Map<ContentId, Rating>();
  const sounds = new Map<ContentId, Rating>();
  let count = 0;
  let total = 0;
  for (const { peakSmile, imageId, imageUrl, soundId, soundName } of logs) {
    if (!isValidSmile(peakSmile)) continue;
    count++;
    total += peakSmile;
    record(images, imageId, peakSmile, '#' + imageId, imageUrl);
    if (soundId != null) record(sounds, soundId, peakSmile, soundLabel(soundId, soundName));
  }
  return { count, average: count ? total / count : null, images: ranked(images), sounds: ranked(sounds) };
}
