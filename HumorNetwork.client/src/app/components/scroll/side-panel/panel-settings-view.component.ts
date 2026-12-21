import { Component } from '@angular/core';
import { AudioSettingsComponent } from '../audio-settings/audio-settings.component';
import { VideoSettingsComponent } from './video-settings.component';
import { RecommendationSettingsComponent } from './recommendation-settings.component';

@Component({
  selector: 'app-panel-settings-view',
  imports: [AudioSettingsComponent, VideoSettingsComponent, RecommendationSettingsComponent],
  template: `
    <section class="mb-4" aria-labelledby="recommendations-title">
      <h2 id="recommendations-title" class="small text-uppercase text-white-50 fw-semibold mb-3">Recommendations</h2>
      <app-recommendation-settings />
    </section>
    <section class="mb-4" aria-labelledby="audio-settings-title">
      <h2 id="audio-settings-title" class="small text-uppercase text-white-50 fw-semibold mb-3">Audio</h2>
      <app-audio-settings />
    </section>
    <section aria-labelledby="video-settings-title">
      <h2 id="video-settings-title" class="small text-uppercase text-white-50 fw-semibold mb-3">Video</h2>
      <app-video-settings />
    </section>
  `,
  styles: ':host { display: block; }'
})
export class PanelSettingsViewComponent {
}
