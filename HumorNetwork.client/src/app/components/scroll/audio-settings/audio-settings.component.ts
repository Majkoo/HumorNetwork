import { Component } from '@angular/core';
import { AudioVolumeComponent } from './audio-volume.component';
import { EqualizeVolumeComponent } from './equalize-volume.component';

@Component({
  selector: 'app-audio-settings',
  imports: [AudioVolumeComponent, EqualizeVolumeComponent],
  template: `
    <app-audio-volume />
    <app-equalize-volume />
  `,
  styles: `
    :host {
      display: grid;
      align-content: start;
      gap: 1.25rem;
    }
  `
})
export class AudioSettingsComponent {
}
