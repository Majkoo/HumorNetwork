import { Component } from '@angular/core';
import { AudioVolumeComponent } from './audio-volume.component';
import { EqualizeVolumeComponent } from './equalize-volume.component';

@Component({
  selector: 'app-audio-settings',
  imports: [AudioVolumeComponent, EqualizeVolumeComponent],
  host: { class: 'd-grid gap-4' },
  template: `
    <app-audio-volume />
    <app-equalize-volume />
  `
})
export class AudioSettingsComponent {
}
