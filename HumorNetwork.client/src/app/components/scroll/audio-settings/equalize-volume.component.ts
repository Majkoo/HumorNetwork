import { Component, inject } from '@angular/core';
import { AudioPlaybackService } from './audio-playback.service';

@Component({
  selector: 'app-equalize-volume',
  template: `
    <label class="form-check form-switch d-flex align-items-center justify-content-between gap-3 p-0 m-0">
      <span class="form-check-label">Balance volume across clips</span>
      <input class="form-check-input m-0 fs-5" type="checkbox" role="switch"
             [checked]="audio.equalizeVolume()" (change)="onChange($event)" />
    </label>
  `,
  styles: `
    :host { display: block; }
    input:not(:checked) {
      background-color: var(--bs-secondary);
      border-color: var(--bs-secondary);
    }
  `
})
export class EqualizeVolumeComponent {
  protected readonly audio = inject(AudioPlaybackService);

  protected onChange(event: Event): void {
    this.audio.setEqualization((event.target as HTMLInputElement).checked);
  }
}
