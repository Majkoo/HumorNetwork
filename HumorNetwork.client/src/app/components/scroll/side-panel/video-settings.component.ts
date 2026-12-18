import { Component, inject } from '@angular/core';
import { ScrollSettingsService, VideoSettings } from '../../../services/scroll-settings.service';

@Component({
  selector: 'app-video-settings',
  host: { class: 'd-grid gap-3' },
  template: `
    <label class="form-check form-switch d-flex align-items-center justify-content-between gap-3 p-0 m-0">
      <span class="form-check-label">Włącz kamerę</span>
      <input class="form-check-input m-0 fs-5" type="checkbox" role="switch"
             [checked]="settingsService.video().cameraEnabled" (change)="onChange('cameraEnabled', $event)" />
    </label>
    <label class="form-check form-switch d-flex align-items-center justify-content-between gap-3 p-0 m-0">
      <span class="form-check-label">Pokaż podgląd kamery</span>
      <input class="form-check-input m-0 fs-5" type="checkbox" role="switch"
             [checked]="settingsService.video().showPreview" (change)="onChange('showPreview', $event)" />
    </label>
    <label class="form-check form-switch d-flex align-items-center justify-content-between gap-3 p-0 m-0">
      <span class="form-check-label">Odbicie lustrzane</span>
      <input class="form-check-input m-0 fs-5" type="checkbox" role="switch"
             [checked]="settingsService.video().mirrorPreview" (change)="onChange('mirrorPreview', $event)" />
    </label>
    <label class="form-check form-switch d-flex align-items-center justify-content-between gap-3 p-0 m-0">
      <span class="form-check-label">Rysuj kontury wykrytej twarzy</span>
      <input class="form-check-input m-0 fs-5" type="checkbox" role="switch"
             [checked]="settingsService.video().showFaceContours" (change)="onChange('showFaceContours', $event)" />
    </label>
    <label class="form-check form-switch d-flex align-items-center justify-content-between gap-3 p-0 m-0">
      <span class="form-check-label">Pokaż wynik uśmiechu</span>
      <input class="form-check-input m-0 fs-5" type="checkbox" role="switch"
             [checked]="settingsService.video().showSmileScore" (change)="onChange('showSmileScore', $event)" />
    </label>
  `,
  styles: `
    input:not(:checked) {
      background-color: var(--bs-secondary);
      border-color: var(--bs-secondary);
    }
  `
})
export class VideoSettingsComponent {
  protected readonly settingsService = inject(ScrollSettingsService);

  protected onChange(option: keyof VideoSettings, event: Event): void {
    this.settingsService.setVideoOption(option, (event.target as HTMLInputElement).checked);
  }
}
