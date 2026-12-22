import { Component, effect, inject, untracked, viewChild } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { cameraReady } from '../../feed.guard';
import { CameraPreviewComponent } from '../controls/camera-preview/camera-preview.component';
import { SmileStateService } from '../../services/smile-state.service';
import { ScrollSettingsService } from '../../services/scroll-settings.service';
import { ScrollPanelService } from '../../services/scroll-panel.service';
import { LogsService } from '../../services/logs.service';
import { ContentApiService } from '../../services/content-api.service';
import { ContentServingService } from '../../services/content-serving.service';
import { MlService } from '../../services/ml.service';
import { AudioPlaybackService } from './audio-settings/audio-playback.service';
import { DataHintToastComponent } from './data-hint-toast.component';
import { ScrollSidePanelComponent } from './side-panel/scroll-side-panel.component';
import { ScrollRunComponent } from './scroll-run.component';
import { RunReactionService } from './run-reaction.service';
import { fadeInOut } from '../../services/animations';

@Component({
  selector: 'app-scroll',
  templateUrl: './scroll.component.html',
  styleUrl: './scroll.component.scss',
  animations: [fadeInOut],
  imports: [CameraPreviewComponent, RouterOutlet, ScrollRunComponent, ScrollSidePanelComponent, DataHintToastComponent],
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
  private readonly router = inject(Router);
  protected readonly camera = viewChild(CameraPreviewComponent);

  get previewCollapsed(): boolean {
    return !this.panel.showingSetup && !this.settingsService.video().showPreview && !this.camera()?.errorMessage;
  }

  protected startRun(): void {
    if (this.camera()?.stage() !== 'ready' || this.smile() === null) return;
    void this.router.navigateByUrl('/feed', { replaceUrl: true, info: cameraReady });
  }

  protected cameraFailed(): void {
    this.panel.closeDrawer();
    if (!this.panel.showingSetup) void this.router.navigateByUrl('/feed/setup', { replaceUrl: true });
  }

  constructor() {
    const training = inject(MlService).training;
    effect(() => {
      const state = training();
      if (state.phase === 'ready' && state.firstTraining) this.panel.offerStatisticsHint();
    });

    effect(() => {
      this.router.lastSuccessfulNavigation();
      if (this.panel.showingSetup || this.panel.showingStatistics) return;
      const camera = this.camera();
      // Reconnect once on return from Statistics, never on a permission or loading state change.
      untracked(() => {
        if (camera && !camera.isActive) void camera.startCamera();
      });
    });
  }
}
