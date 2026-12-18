import { Component } from '@angular/core';
import { AudioSettingsComponent } from '../audio-settings/audio-settings.component';

@Component({
  selector: 'app-panel-settings-view',
  imports: [AudioSettingsComponent],
  template: '<app-audio-settings />',
  styles: ':host { display: block; }'
})
export class PanelSettingsViewComponent {
}
