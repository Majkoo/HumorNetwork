import { HttpClient } from '@angular/common/http';
import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom, forkJoin } from 'rxjs';
import { environment } from '../../environments/environment';
import { ContentCatalog, ContentId, ServedImage, ServedSound } from '../models/content.model';

interface ImageDto {
  id: ContentId;
  'img-url': string;
  'vendor-url'?: string;
}

interface SoundDto {
  id: ContentId;
  name: string;
  'sound-url': string;
}

@Injectable()
export class ContentApiService {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  async loadCatalog(): Promise<ContentCatalog> {
    const base = environment.cdnUrl;
    const { images, sounds } = await firstValueFrom(forkJoin({
      images: this.http.get<ImageDto[]>(`${base}/images.json`),
      sounds: this.http.get<SoundDto[]>(`${base}/sounds.json`)
    }).pipe(takeUntilDestroyed(this.destroyRef)));

    const byImageId = new Map<ContentId, ServedImage>();
    const bySoundId = new Map<ContentId, ServedSound>();
    for (const image of images) {
      if (!image['img-url']) continue;
      byImageId.set(image.id, {
        id: image.id,
        url: new URL(image['img-url'], base).href,
        vendorUrl: image['vendor-url'] ?? null
      });
    }
    for (const sound of sounds) {
      if (!sound['sound-url']) continue;
      bySoundId.set(sound.id, {
        id: sound.id,
        name: sound.name,
        url: new URL(sound['sound-url'], base).href
      });
    }
    return { images: byImageId, sounds: bySoundId };
  }
}
