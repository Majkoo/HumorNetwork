import { Component, inject } from '@angular/core';
import { AudioPlaybackService } from './audio-playback.service';

@Component({
  selector: 'app-equalize-volume',
  template: `
    <label class="form-check">
      <input class="form-check-input" type="checkbox" [checked]="audio.equalizeVolume()"
             (change)="onChange($event)" />
      <span class="form-check-label">Wyrównaj poziom głośności</span>
    </label>
  `,
  styles: `
    :host { display: block; }
    input { border-color: white; }
  `
})
export class EqualizeVolumeComponent {
  protected readonly audio = inject(AudioPlaybackService);

  protected onChange(event: Event): void {
    this.audio.setEqualization((event.target as HTMLInputElement).checked);
  }
}
