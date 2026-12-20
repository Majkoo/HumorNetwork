import { inject, Injectable } from '@angular/core';
import {
  CatalogIds, ContentCatalog, ContentId, ContentPair, ContentSuggestion, PairMedia, RankedContent, ServedImage, ServedSound
} from '../models/content.model';
import { ContentApiService } from './content-api.service';
import { MlService } from './ml.service';
import { ScrollSettingsService } from './scroll-settings.service';

function catalogId(segment: string, ids: readonly ContentId[]): ContentId {
  // Match a numeric ID only if it round-trips exactly (no exponents or leading zeros).
  const numeric = Number(segment);
  return String(numeric) === segment && ids.includes(numeric) ? numeric : segment;
}

@Injectable()
export class ContentServingService {
  private readonly api = inject(ContentApiService);
  private readonly ml = inject(MlService);
  private readonly settings = inject(ScrollSettingsService);
  private catalog?: ContentCatalog;
  private ids?: Promise<CatalogIds>;

  private catalogIds(): Promise<CatalogIds> {
    // Statistics and an in-flight Scroll request share the exact same ID ordering.
    return this.ids ??= this.api.loadCatalog().then(catalog => {
      if (!catalog.images.size) throw new Error('Empty image catalog');
      this.catalog = catalog;
      return { images: [...catalog.images.keys()], sounds: [...catalog.sounds.keys()] };
    }).catch(error => {
      this.ids = undefined;
      throw error;
    });
  }

  // One decision for both media. Resolving either asset must never resample the pair.
  async suggest(withSound: boolean): Promise<ContentSuggestion> {
    return this.ml.suggest(await this.catalogIds(), withSound, this.settings.recommendations());
  }

  async bestPairs(signal: AbortSignal): Promise<RankedContent[]> {
    const pairs = await this.ml.bestPairs(await this.catalogIds(), signal);
    return pairs.map(pair => ({
      ...this.media(pair),
      predictedSmile: pair.predictedSmile, seen: pair.seen
    }));
  }

  async availableMedia(): Promise<ContentCatalog> {
    await this.catalogIds();
    return this.catalog!;
  }

  // Resolve the exact pair and a fallback for visitors without a personal ranking.
  async resolvePair(imageId: string, soundId: string) {
    const { images, sounds } = await this.catalogIds();
    const pair = this.media({ imageId: catalogId(imageId, images), soundId: catalogId(soundId, sounds) });
    const next = images.length * sounds.length <= 1 ? null : this.media({
      imageId: images[(images.indexOf(pair.image.id) + 1) % images.length],
      soundId: sounds[(sounds.indexOf(pair.sound.id) + 1) % sounds.length]
    });
    return { pair, next };
  }

  async predictionFor(pair: PairMedia, signal: AbortSignal): Promise<number | null> {
    const [score] = await this.predictionsFor([pair], signal);
    return score;
  }

  async predictionsFor(pairs: readonly PairMedia[], signal: AbortSignal): Promise<(number | null)[]> {
    return this.ml.predictionsFor(await this.catalogIds(), pairs.map(({ image, sound }) => ({
      imageId: image.id, soundId: sound.id
    })), signal);
  }

  private media(pair: ContentPair): PairMedia {
    const image = this.getImg(pair);
    const sound = this.getSound(pair);
    if (!sound) throw new Error('Missing sound');
    return { image, sound };
  }

  getImg({ imageId }: ContentPair): ServedImage {
    const image = this.catalog?.images.get(imageId);
    if (!image) throw new Error('Unknown image ID');
    return image;
  }

  getSound({ soundId }: ContentPair): ServedSound | null {
    if (soundId === null) return null;
    const sound = this.catalog?.sounds.get(soundId);
    if (!sound) throw new Error('Unknown sound ID');
    return sound;
  }
}
