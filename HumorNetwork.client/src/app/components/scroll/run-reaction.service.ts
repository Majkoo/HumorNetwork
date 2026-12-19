import { DestroyRef, effect, inject, Injectable } from '@angular/core';
import { ReactionLogEntry } from '../../models/reaction-log-entry.model';
import { LogsService } from '../../services/logs.service';
import { SmileStateService } from '../../services/smile-state.service';

export interface ServedImage {
  readonly id: number | string;
  readonly url: string;
  readonly vendorUrl: string | null;
}

export interface ServedSound {
  readonly id: number | string;
  readonly name: string;
  readonly url: string;
}

@Injectable()
export class RunReactionService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly logs = inject(LogsService);
  private readonly smileState = inject(SmileStateService);
  private current: {
    image: ServedImage;
    sound: ServedSound | null;
    startedAt: string;
    peakSmile: number | null;
  } | null = null;

  constructor() {
    effect(() => {
      const score = this.smileState.smile();
      if (this.current && score !== null) {
        this.current.peakSmile = Math.max(this.current.peakSmile ?? 0, score);
      }
    });
    this.destroyRef.onDestroy(() => this.finish());
  }

  start(image: ServedImage, sound: ServedSound | null): void {
    this.finish();
    this.current = {
      image,
      sound,
      startedAt: new Date().toISOString(),
      peakSmile: this.smileState.smile()
    };
  }

  finish(): void {
    if (!this.current) return;
    const latestSmile = this.smileState.smile();
    if (latestSmile !== null) {
      this.current.peakSmile = Math.max(this.current.peakSmile ?? 0, latestSmile);
    }
    const { image, sound, startedAt, peakSmile } = this.current;
    const entry: ReactionLogEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      imageId: image.id,
      imageUrl: image.url,
      vendorUrl: image.vendorUrl,
      soundId: sound?.id ?? null,
      soundName: sound?.name ?? null,
      soundUrl: sound?.url ?? null,
      startedAt,
      endedAt: new Date().toISOString(),
      peakSmile
    };
    this.current = null;
    this.logs.add(entry);
  }
}
