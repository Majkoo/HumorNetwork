import { Component, inject } from '@angular/core';
import { AudioPlaybackService } from './audio-playback.service';

@Component({
  selector: 'app-audio-volume',
  template: `
    <button type="button" class="volume-toggle" [class.is-muted]="audio.volume() === 0"
            [attr.aria-label]="audio.volume() === 0 ? 'Włącz dźwięk' : 'Wycisz dźwięk'"
            [attr.aria-pressed]="audio.volume() === 0" (click)="audio.toggleMute()">
      <i class="fa" [class.fa-volume-up]="audio.volume() > 0"
         [class.fa-volume-off]="audio.volume() === 0" aria-hidden="true"></i>
    </button>
    <input type="range" min="0" max="100" step="1" aria-label="Głośność"
           [value]="audio.volume()" (input)="onInput($event)" />
  `,
  styles: `
    :host { display: flex; align-items: center; gap: 0.5rem; }
    input { flex: 1; min-width: 0; accent-color: var(--bs-success); }
    .volume-toggle {
      position: relative;
      display: grid;
      flex: none;
      place-items: center;
      width: 2rem;
      height: 2rem;
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font-size: 1.25rem;
    }
    .volume-toggle.is-muted::after {
      content: '';
      position: absolute;
      width: 1.4rem;
      height: 2px;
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
