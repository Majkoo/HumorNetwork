import { Component, DestroyRef, HostListener, inject, Input, OnInit, signal } from '@angular/core';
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
  private readonly serving = inject(ContentServingService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly audio = inject(AudioPlaybackService);
  private readonly reactions = inject(RunReactionService);
  private loadedWhilePaused = false;

  readonly current = signal<ServedContent | null>(null);
  readonly loading = signal(false);
  readonly imageLoading = signal(false);
  readonly error = signal<string | null>(null);

  @Input() set paused(value: boolean) {
    if (this.reactions.paused === value) return;
    this.reactions.paused = value;
    if (value) this.audio.pause();
    else void this.resume();
  }

  constructor() {
    this.destroyRef.onDestroy(() => {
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
      this.error.set('Nie udało się wczytać obrazu lub dźwięku.');
    } finally {
      this.loading.set(false);
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.reactions.paused || event.code !== 'Space' || event.repeat || !this.current() ||
        event.altKey || event.ctrlKey || event.metaKey) return;

    const target = event.target;
    if (target instanceof HTMLElement &&
        target.closest('button, input, textarea, select, a, [contenteditable], [role="button"]')) return;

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
    if (content.sound && await this.audio.play(content.sound.url)) {
      this.reactions.soundStarted(content);
    }
  }

  onImageError(content: ServedContent): void {
    if (this.current() !== content) return;
    this.imageLoading.set(false);
    this.error.set('Nie udało się załadować obrazu. Spróbuj następnego.');
  }
}
