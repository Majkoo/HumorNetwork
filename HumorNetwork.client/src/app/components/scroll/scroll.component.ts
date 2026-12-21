import { Component, effect, inject, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CameraPreviewComponent } from '../controls/camera-preview/camera-preview.component';
import { SmileStateService } from '../../services/smile-state.service';
import { ScrollSettingsService } from '../../services/scroll-settings.service';
import { ScrollPanelService } from '../../services/scroll-panel.service';
import { LogsService } from '../../services/logs.service';
import { ContentApiService } from '../../services/content-api.service';
import { ContentServingService } from '../../services/content-serving.service';
import { MlService } from '../../services/ml.service';
import { AudioPlaybackService } from './audio-settings/audio-playback.service';
import { ScrollSidePanelComponent } from './side-panel/scroll-side-panel.component';
import { ScrollRunComponent } from './scroll-run.component';
import { RunReactionService } from './run-reaction.service';

@Component({
  selector: 'app-scroll',
  templateUrl: './scroll.component.html',
  styleUrl: './scroll.component.scss',
  imports: [CameraPreviewComponent, RouterOutlet, ScrollRunComponent, ScrollSidePanelComponent],
  providers: [
    SmileStateService, ScrollSettingsService, AudioPlaybackService, LogsService,
    ContentApiService, MlService, ContentServingService, RunReactionService
  ]
})
export class ScrollComponent {
  protected readonly panel = inject(ScrollPanelService);
  protected readonly sessionId = inject(RunReactionService).sessionId;
  protected readonly settingsService = inject(ScrollSettingsService);
  private readonly camera = viewChild(CameraPreviewComponent);

  get previewCollapsed(): boolean {
    return !this.settingsService.video().showPreview && !this.camera()?.errorMessage;
  }

  constructor() {
    const training = inject(MlService).training;
    effect(() => {
      const state = training();
      if (state.phase === 'ready' && state.firstTraining) this.panel.offerStatisticsHint();
    });

    effect(() => {
      const camera = this.camera();
      const enabled = this.settingsService.video().cameraEnabled;
      if (!camera) return;

      if (enabled) void camera.startCamera();
      else camera.stopCamera();
    });
  }
}
