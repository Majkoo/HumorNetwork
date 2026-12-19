import { inject, Injectable } from '@angular/core';
import { CatalogIds, ContentCatalog, ContentSuggestion, ServedImage, ServedSound } from '../models/content.model';
import { ContentApiService } from './content-api.service';
import { MlService } from './ml.service';
import { ScrollSettingsService } from './scroll-settings.service';

@Injectable()
export class ContentServingService {
  private readonly api = inject(ContentApiService);
  private readonly ml = inject(MlService);
  private readonly settings = inject(ScrollSettingsService);
  private catalog?: ContentCatalog;
  private ids?: CatalogIds;

  // One decision for both media. Resolving either asset must never resample the pair.
  async suggest(withSound: boolean): Promise<ContentSuggestion> {
    if (!this.ids) {
      const catalog = await this.api.loadCatalog();
      if (!catalog.images.size) throw new Error('Empty image catalog');
      this.catalog = catalog;
      this.ids = { images: [...catalog.images.keys()], sounds: [...catalog.sounds.keys()] };
    }
    return this.ml.suggest(this.ids, withSound, this.settings.recommendations());
  }

  getImg({ imageId }: ContentSuggestion): ServedImage {
    const image = this.catalog?.images.get(imageId);
    if (!image) throw new Error('Unknown image ID');
    return image;
  }

  getSound({ soundId }: ContentSuggestion): ServedSound | null {
    if (soundId === null) return null;
    const sound = this.catalog?.sounds.get(soundId);
    if (!sound) throw new Error('Unknown sound ID');
    return sound;
  }
}
