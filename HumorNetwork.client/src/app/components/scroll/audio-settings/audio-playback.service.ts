import { computed, DestroyRef, inject, Injectable } from '@angular/core';
import { ScrollSettingsService } from '../../../services/scroll-settings.service';

@Injectable()
export class AudioPlaybackService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly settingsService = inject(ScrollSettingsService);
  private readonly samples = new Float32Array(2048);
  private audio: HTMLAudioElement | null = null;
  private resumeOnReturn = false;
  private overrideMute = false;
  private context: AudioContext | null = null;
  private source: MediaElementAudioSourceNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private outputGain: GainNode | null = null;
  private limiter: DynamicsCompressorNode | null = null;
  private analysisTimer: number | null = null;
  private gainAdjustment = 1;
  readonly volume = computed(() => this.settingsService.audio().volume);
  readonly equalizeVolume = computed(() => this.settingsService.audio().equalizeVolume);

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.stop();
      this.stopAnalysis();
      this.source?.disconnect();
      this.compressor?.disconnect();
      this.analyser?.disconnect();
      this.outputGain?.disconnect();
      this.limiter?.disconnect();
      void this.context?.close();
      this.audio?.removeAttribute('src');
      this.audio?.load();
    });
  }

  setVolume(value: number): void {
    const volume = Math.max(0, Math.min(100, value));
    this.settingsService.updateAudio({
      volume,
      ...(volume > 0 ? { lastAudibleVolume: volume } : {})
    });
    this.updateOutputGain();
  }

  toggleMute(): void {
    this.setVolume(this.volume() === 0 ? this.settingsService.audio().lastAudibleVolume : 0);
  }

  setEqualization(enabled: boolean): void {
    if (enabled && typeof AudioContext === 'undefined') return;
    this.settingsService.updateAudio({ equalizeVolume: enabled });
    if (!this.audio) return;

    if (enabled) this.ensureGraph();
    this.connectGraph();
    this.gainAdjustment = 1;
    this.updateOutputGain();
    if (enabled && !this.audio.paused) this.startAnalysis();
    else this.stopAnalysis();
    this.resumeContext();
  }

  private playbackVolume(): number {
    return this.overrideMute && !this.volume() ? this.settingsService.audio().lastAudibleVolume : this.volume();
  }

  async play(url: string, overrideMute = false): Promise<boolean> {
    this.overrideMute = overrideMute;
    this.resumeOnReturn = false;
    this.audio ??= this.createAudio();
    this.audio.pause();
    if (this.equalizeVolume()) this.ensureGraph();
    this.gainAdjustment = 1;
    this.updateOutputGain();
    this.audio.src = url;
    return this.startPlayback(this.audio);
  }

  pause(): void {
    if (!this.audio || this.audio.paused || this.audio.ended) return;
    this.resumeOnReturn = true;
    this.audio.pause();
  }

  async resume(): Promise<boolean> {
    if (!this.resumeOnReturn || !this.audio) return false;
    this.resumeOnReturn = false;
    return this.startPlayback(this.audio);
  }

  private async startPlayback(audio: HTMLAudioElement): Promise<boolean> {
    this.resumeContext();
    try {
      await audio.play();
      return this.playbackVolume() > 0 && this.context?.state !== 'suspended';
    } catch {
      // Autoplay can be blocked before the first user interaction.
      return false;
    }
  }

  private resumeContext(): void {
    if (this.context?.state === 'suspended') {
      void this.context.resume().catch(() => {
        // The browser may require another user gesture.
      });
    }
  }

  stop(): void {
    this.resumeOnReturn = false;
    if (!this.audio) return;
    this.audio.pause();
    this.audio.currentTime = 0;
  }

  private createAudio(): HTMLAudioElement {
    const audio = new Audio();
    // The CDN allows CORS for local development; Web Audio needs a CORS-enabled media source.
    audio.crossOrigin = 'anonymous';
    audio.addEventListener('play', () => {
      if (this.equalizeVolume()) this.startAnalysis();
    });
    audio.addEventListener('pause', () => this.stopAnalysis());
    audio.addEventListener('ended', () => this.stopAnalysis());
    return audio;
  }

  private ensureGraph(): void {
    if (this.context || !this.audio) return;

    const context = new AudioContext();
    const source = context.createMediaElementSource(this.audio);
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -24;
    compressor.knee.value = 20;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.25;
    const analyser = context.createAnalyser();
    analyser.fftSize = this.samples.length;
    const outputGain = context.createGain();
    outputGain.gain.value = this.playbackVolume() / 100;
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -6;
    limiter.knee.value = 0;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.1;

    this.context = context;
    this.source = source;
    this.compressor = compressor;
    this.analyser = analyser;
    this.outputGain = outputGain;
    this.limiter = limiter;
    this.audio.volume = 1;
    this.connectGraph();
  }

  private connectGraph(): void {
    if (!this.context || !this.source || !this.compressor || !this.analyser ||
        !this.outputGain || !this.limiter) return;

    this.source.disconnect();
    this.compressor.disconnect();
    this.analyser.disconnect();
    this.outputGain.disconnect();
    this.limiter.disconnect();
    if (this.equalizeVolume()) {
      this.source.connect(this.compressor);
      this.compressor.connect(this.analyser);
      this.analyser.connect(this.outputGain);
      this.outputGain.connect(this.limiter);
      this.limiter.connect(this.context.destination);
    } else {
      this.source.connect(this.outputGain);
      this.outputGain.connect(this.context.destination);
    }
  }

  private startAnalysis(): void {
    if (this.analysisTimer !== null) return;
    this.analysisTimer = window.setInterval(() => this.adjustGain(), 100);
  }

  private stopAnalysis(): void {
    if (this.analysisTimer === null) return;
    window.clearInterval(this.analysisTimer);
    this.analysisTimer = null;
  }

  private adjustGain(): void {
    if (!this.equalizeVolume() || !this.analyser || this.audio?.paused) return;

    this.analyser.getFloatTimeDomainData(this.samples);
    let sumOfSquares = 0;
    for (const sample of this.samples) sumOfSquares += sample * sample;
    const rms = Math.sqrt(sumOfSquares / this.samples.length);
    if (rms < 0.003) return;

    // Aim for roughly -20 dBFS RMS at 100% slider volume, with bounded gain on quiet clips.
    const desiredAdjustment = Math.max(0.25, Math.min(4, 0.1 / rms));
    const speed = desiredAdjustment < this.gainAdjustment ? 0.7 : 0.25;
    this.gainAdjustment += (desiredAdjustment - this.gainAdjustment) * speed;
    this.updateOutputGain();
  }

  private updateOutputGain(): void {
    const level = this.playbackVolume() / 100;
    if (!this.context || !this.outputGain) {
      if (this.audio) this.audio.volume = level;
      return;
    }

    const gain = level * (this.equalizeVolume() ? this.gainAdjustment : 1);
    const now = this.context.currentTime;
    const parameter = this.outputGain.gain;
    parameter.cancelScheduledValues(now);
    parameter.setValueAtTime(parameter.value, now);
    if (level === 0) parameter.setValueAtTime(0, now);
    else parameter.setTargetAtTime(gain, now, 0.08);
  }
}
