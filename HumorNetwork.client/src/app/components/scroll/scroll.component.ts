import { Component, effect, inject, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CameraPreviewComponent } from '../controls/camera-preview/camera-preview.component';
import { SmileStateService } from '../../services/smile-state.service';
import { ScrollSettingsService } from '../../services/scroll-settings.service';
import { LogsService } from '../../services/logs.service';
import { AudioPlaybackService } from './audio-settings/audio-playback.service';
import { ScrollSidePanelComponent } from './side-panel/scroll-side-panel.component';

@Component({
  selector: 'app-scroll',
  templateUrl: './scroll.component.html',
  styleUrl: './scroll.component.scss',
  imports: [CameraPreviewComponent, RouterOutlet, ScrollSidePanelComponent],
  providers: [SmileStateService, ScrollSettingsService, AudioPlaybackService, LogsService]
})
export class ScrollComponent {
  protected readonly settingsService = inject(ScrollSettingsService);
  private readonly camera = viewChild(CameraPreviewComponent);

  get previewCollapsed(): boolean {
    return !this.settingsService.video().showPreview && !this.camera()?.errorMessage;
  }

  constructor() {
    effect(() => {
      const camera = this.camera();
      const enabled = this.settingsService.video().cameraEnabled;
      if (!camera) return;

      if (enabled) void camera.startCamera();
      else camera.stopCamera();
    });
  }
}
