import { Component, DestroyRef, HostListener, inject, Input, OnInit, signal } from '@angular/core';
import { ScrollPanelService } from '../../services/scroll-panel.service';
import { ServedContent } from '../../models/content.model';
import { ContentServingService } from '../../services/content-serving.service';
import { AudioPlaybackService } from './audio-settings/audio-playback.service';
import { RunReactionService } from './run-reaction.service';

@Component({
  selector: 'app-scroll-run',
  templateUrl: './scroll-run.component.html',
  styleUrl: './scroll-run.component.scss'
})
export class ScrollRunComponent implements OnInit {
  private readonly panel = inject(ScrollPanelService);
  private readonly serving = inject(ContentServingService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly audio = inject(AudioPlaybackService);
  private readonly reactions = inject(RunReactionService);
  private loadedWhilePaused = false;
  private swipeStart?: Touch;
  protected readonly pull = signal(0);

  readonly current = signal<ServedContent | null>(null);
  readonly loading = signal(false);
  readonly imageLoading = signal(false);
  readonly error = signal<string | null>(null);

  @Input() set paused(value: boolean) {
    if (this.reactions.paused === value) return;
    this.reactions.paused = value;
    if (value) {
      this.panel.dismissDataHint();
      this.cancelSwipe();
      this.audio.pause();
    } else void this.resume();
  }

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.panel.dismissDataHint();
      this.reactions.finish();
      this.audio.stop();
    });
  }

  ngOnInit(): void {
    void this.next();
  }

  private async resume(): Promise<void> {
    const content = this.current();
    if (!content) {
      // The deferred run may have mounted after navigation to Statistics.
      if (!this.error()) await this.next();
    } else if (this.loadedWhilePaused) {
      this.loadedWhilePaused = false;
      await this.onImageLoad(content);
    } else if (content.sound && await this.audio.resume()) {
      this.reactions.soundStarted(content);
    }
  }

  async next(): Promise<void> {
    if (this.reactions.paused || this.loading()) return;
    this.cancelSwipe();
    this.reactions.finish();
    this.audio.stop();
    this.loading.set(true);
    this.current.set(null);
    this.error.set(null);
    try {
      const suggestion = await this.serving.suggest(this.audio.volume() > 0);
      if (this.destroyRef.destroyed) return;
      const image = this.serving.getImg(suggestion);
      const sound = this.serving.getSound(suggestion);
      this.imageLoading.set(true);
      this.current.set({ image, sound, suggestion });
    } catch {
      this.error.set('Couldn’t load the image or sound.');
    } finally {
      this.loading.set(false);
    }
  }

  protected startSwipe(event: TouchEvent): void {
    this.cancelSwipe();
    if (event.touches.length === 1 && !this.reactions.paused && !this.loading()) {
      this.swipeStart = event.touches[0];
    }
  }

  protected moveSwipe(event: TouchEvent): void {
    if (!this.swipeStart) return;
    if (event.touches.length !== 1) return this.cancelSwipe();
    const distance = this.swipeDistance(event.touches[0]);
    // Keep the browser from treating a quick flick as momentum scrolling and swallowing the next tap.
    if (distance > 0 && event.cancelable) event.preventDefault();
    this.pull.set(Math.min(72, distance / 2));
  }

  protected endSwipe(event: TouchEvent): void {
    const advance = !event.touches.length && this.swipeDistance(event.changedTouches[0]) >= 56;
    this.cancelSwipe();
    if (advance) void this.next();
  }

  protected cancelSwipe(): void {
    this.swipeStart = undefined;
    this.pull.set(0);
  }

  private swipeDistance(touch: Touch): number {
    const start = this.swipeStart;
    if (!start || touch.identifier !== start.identifier) return 0;
    const up = start.clientY - touch.clientY;
    return up > Math.abs(touch.clientX - start.clientX) * 1.5 ? up : 0;
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.reactions.paused || event.code !== 'Space' || event.repeat || !this.current() ||
        event.altKey || event.ctrlKey || event.metaKey) return;

    const target = event.target;
    if (target instanceof HTMLElement &&
        target.closest('.offcanvas, button, input, textarea, select, a, [contenteditable], [role="button"]')) return;

    event.preventDefault();
    void this.next();
  }

  async onImageLoad(content: ServedContent): Promise<void> {
    if (this.current() !== content || !this.imageLoading()) return;
    if (this.reactions.paused) {
      this.loadedWhilePaused = true;
      return;
    }
    this.imageLoading.set(false);
    this.reactions.start(content);
    this.panel.imageShown();
    if (content.sound && await this.audio.play(content.sound.url)) {
      this.reactions.soundStarted(content);
    }
  }

  onImageError(content: ServedContent): void {
    if (this.current() !== content) return;
    this.imageLoading.set(false);
    this.error.set('Couldn’t load this image. Try the next one.');
  }
}
