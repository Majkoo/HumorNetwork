import { Component, inject } from '@angular/core';
import { AudioPlaybackService } from './audio-playback.service';

@Component({
  selector: 'app-audio-volume',
  template: `
    <button type="button" class="volume-toggle d-grid p-0 border-0 fs-5" [class.is-muted]="audio.volume() === 0"
            [attr.aria-label]="audio.volume() === 0 ? 'Unmute' : 'Mute'"
            [attr.aria-pressed]="audio.volume() === 0" (click)="audio.toggleMute()">
      <i class="fa" [class.fa-volume-up]="audio.volume() > 0"
         [class.fa-volume-off]="audio.volume() === 0" aria-hidden="true"></i>
    </button>
    <input type="range" min="0" max="100" step="1" aria-label="Volume"
           [value]="audio.volume()" (input)="onInput($event)" />
  `,
  styles: `
    :host { display: flex; align-items: center; gap: var(--space-2); }
    input { flex: 1; min-width: 0; }
    .volume-toggle {
      position: relative;
      flex: none;
      place-items: center;
      width: var(--space-lg);
      height: var(--space-lg);
      background: transparent;
      color: inherit;
    }
    .volume-toggle.is-muted::after {
      content: '';
      position: absolute;
      width: var(--audio-icon);
      height: var(--stroke);
      background: currentColor;
      transform: rotate(-45deg);
    }
  `
})
export class AudioVolumeComponent {
  protected readonly audio = inject(AudioPlaybackService);

  protected onInput(event: Event): void {
    this.audio.setVolume(Number((event.target as HTMLInputElement).value));
  }
}
