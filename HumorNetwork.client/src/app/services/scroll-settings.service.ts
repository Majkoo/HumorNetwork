import { computed, Injectable, signal } from '@angular/core';

export interface AudioSettings {
  readonly volume: number;
  readonly lastAudibleVolume: number;
  readonly equalizeVolume: boolean;
}

export interface VideoSettings {
  readonly showPreview: boolean;
  readonly mirrorPreview: boolean;
  readonly showFaceContours: boolean;
  readonly showSmileScore: boolean;
}

export interface ScrollSettings {
  readonly audio: AudioSettings;
  readonly video: VideoSettings;
}

@Injectable()
export class ScrollSettingsService {
  private readonly state = signal<ScrollSettings>({
    audio: {
      volume: 10,
      lastAudibleVolume: 10,
      equalizeVolume: false
    },
    video: {
      showPreview: true,
      mirrorPreview: true,
      showFaceContours: true,
      showSmileScore: true
    }
  });

  readonly settings = this.state.asReadonly();
  readonly audio = computed(() => this.settings().audio);
  readonly video = computed(() => this.settings().video);

  updateAudio(changes: Partial<AudioSettings>): void {
    this.state.update(settings => ({
      ...settings,
      audio: { ...settings.audio, ...changes }
    }));
  }

  updateVideo(changes: Partial<VideoSettings>): void {
    this.state.update(settings => ({
      ...settings,
      video: { ...settings.video, ...changes }
    }));
  }

  setVideoOption<K extends keyof VideoSettings>(option: K, value: VideoSettings[K]): void {
    this.state.update(settings => ({
      ...settings,
      video: { ...settings.video, [option]: value }
    }));
  }
}
