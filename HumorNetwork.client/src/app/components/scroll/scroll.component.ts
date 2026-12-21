import { Component, DestroyRef, effect, inject, viewChild } from '@angular/core';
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
import { fadeInOut } from '../../services/animations';

@Component({
  selector: 'app-scroll',
  templateUrl: './scroll.component.html',
  styleUrl: './scroll.component.scss',
  animations: [fadeInOut],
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
  protected readonly smile = inject(SmileStateService).smile;
  private readonly camera = viewChild(CameraPreviewComponent);

  get previewCollapsed(): boolean {
    return this.panel.runStarted() && !this.settingsService.video().showPreview && !this.camera()?.errorMessage;
  }

  protected startRun(withCamera: boolean): void {
    if (withCamera && this.smile() === null) return;
    this.settingsService.setVideoOption('cameraEnabled', withCamera);
    this.panel.runStarted.set(true);
  }

  protected retryCamera(camera: CameraPreviewComponent): void {
    camera.stopCamera();
    void camera.startCamera();
  }

  constructor() {
    inject(DestroyRef).onDestroy(() => this.panel.runStarted.set(false));
    const training = inject(MlService).training;
    effect(() => {
      const state = training();
      if (state.phase === 'ready' && state.firstTraining) this.panel.offerStatisticsHint();
    });

    effect(() => {
      if (!this.panel.runStarted()) return;
      const camera = this.camera();
      const enabled = this.settingsService.video().cameraEnabled;
      if (!camera) return;

      if (!enabled) camera.stopCamera();
      else if (!camera.isActive) void camera.startCamera();
    });
  }
}
