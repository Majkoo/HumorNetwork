import { inject, Injectable } from '@angular/core';
import {
  CatalogIds, ContentCatalog, ContentPair, ContentSuggestion, RankedContent, ServedImage, ServedSound
} from '../models/content.model';
import { ContentApiService } from './content-api.service';
import { MlService } from './ml.service';
import { ScrollSettingsService } from './scroll-settings.service';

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
      image: this.getImg(pair), sound: this.getSound(pair)!,
      predictedSmile: pair.predictedSmile, seen: pair.seen
    }));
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
