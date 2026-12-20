import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PairMedia } from '../../../models/content.model';
import { AudioPlaybackService } from '../audio-settings/audio-playback.service';
import { CopyPairLinkComponent } from './copy-pair-link.component';
import { soundLabel } from './preferences';

@Component({
  selector: 'app-pair-playback',
  imports: [CopyPairLinkComponent],
  // A replay must not replace the paused Scroll audio or open a reaction window.
  providers: [AudioPlaybackService],
  templateUrl: './pair-playback.component.html',
  styleUrl: './pair-playback.component.scss'
})
export class PairPlaybackComponent {
  readonly pair = input.required<PairMedia>();
  private readonly router = inject(Router);
  protected readonly audio = inject(AudioPlaybackService);
  protected readonly soundLabel = soundLabel;
  protected readonly image = signal<'loading' | 'ready' | 'error'>('loading');
  protected readonly playback = signal<'idle' | 'starting' | 'played' | 'blocked'>('idle');

  protected imageReady(): void {
    this.image.set('ready');
    // Navigation info only accompanies an explicit playback request. Refreshes and
    // shared links always wait for a gesture on the receiving device.
    if (this.router.lastSuccessfulNavigation()?.extras.info === 'play-pair' && this.audio.volume()) {
      void this.play();
    }
  }

  protected async play(): Promise<void> {
    if (this.image() !== 'ready' || this.playback() === 'starting') return;
    this.playback.set('starting');
    try {
      const played = await this.audio.play(this.pair().sound.url, true);
      this.playback.set(played ? 'played' : 'blocked');
    } catch {
      this.playback.set('blocked');
    }
  }
}
