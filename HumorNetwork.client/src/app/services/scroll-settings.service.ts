import { computed, Injectable, signal } from '@angular/core';

export interface AudioSettings {
  readonly volume: number;
  readonly lastAudibleVolume: number;
  readonly equalizeVolume: boolean;
}

export interface VideoSettings {
  readonly cameraEnabled: boolean;
  readonly showPreview: boolean;
  readonly mirrorPreview: boolean;
  readonly showFaceContours: boolean;
  readonly showSmileScore: boolean;
}

export interface ScrollSettings {
  readonly audio: AudioSettings;
  readonly video: VideoSettings;
}

const storageKey = 'humorNetwork.scrollSettings';

const defaultSettings: ScrollSettings = {
  audio: {
    volume: 20,
    lastAudibleVolume: 20,
    equalizeVolume: true
  },
  video: {
    cameraEnabled: true,
    showPreview: true,
    mirrorPreview: true,
    showFaceContours: true,
    showSmileScore: true
  }
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function booleanOrDefault(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function volumeOrDefault(value: unknown, fallback: number, allowZero = true): number {
  return typeof value === 'number' && Number.isFinite(value) && value <= 100 && (allowZero ? value >= 0 : value > 0)
    ? value : fallback;
}

function loadSettings(): ScrollSettings {
  try {
    if (typeof localStorage === 'undefined') return defaultSettings;
    const raw = localStorage.getItem(storageKey);
    if (!raw) return defaultSettings;

    const saved: unknown = JSON.parse(raw);
    if (!isRecord(saved)) return defaultSettings;
    const audio = isRecord(saved['audio']) ? saved['audio'] : {};
    const video = isRecord(saved['video']) ? saved['video'] : {};

    return {
      audio: {
        volume: volumeOrDefault(audio['volume'], defaultSettings.audio.volume),
        lastAudibleVolume: volumeOrDefault(audio['lastAudibleVolume'], defaultSettings.audio.lastAudibleVolume, false),
        equalizeVolume: booleanOrDefault(audio['equalizeVolume'], defaultSettings.audio.equalizeVolume)
      },
      video: {
        cameraEnabled: booleanOrDefault(video['cameraEnabled'], defaultSettings.video.cameraEnabled),
        showPreview: booleanOrDefault(video['showPreview'], defaultSettings.video.showPreview),
        mirrorPreview: booleanOrDefault(video['mirrorPreview'], defaultSettings.video.mirrorPreview),
        showFaceContours: booleanOrDefault(video['showFaceContours'], defaultSettings.video.showFaceContours),
        showSmileScore: booleanOrDefault(video['showSmileScore'], defaultSettings.video.showSmileScore)
      }
    };
  } catch {
    return defaultSettings;
  }
}

@Injectable()
export class ScrollSettingsService {
  private readonly state = signal<ScrollSettings>(loadSettings());

  readonly settings = this.state.asReadonly();
  readonly audio = computed(() => this.settings().audio);
  readonly video = computed(() => this.settings().video);

  constructor() {
    this.persistSettings();
  }

  updateAudio(changes: Partial<AudioSettings>): void {
    this.state.update(settings => ({
      ...settings,
      audio: { ...settings.audio, ...changes }
    }));
    this.persistSettings();
  }

  updateVideo(changes: Partial<VideoSettings>): void {
    this.state.update(settings => ({
      ...settings,
      video: { ...settings.video, ...changes }
    }));
    this.persistSettings();
  }

  setVideoOption<K extends keyof VideoSettings>(option: K, value: VideoSettings[K]): void {
    this.updateVideo({ [option]: value });
  }

  private persistSettings(): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, JSON.stringify(this.state()));
      }
    } catch {
      // Settings stay usable in memory if browser storage is unavailable.
    }
  }
}
