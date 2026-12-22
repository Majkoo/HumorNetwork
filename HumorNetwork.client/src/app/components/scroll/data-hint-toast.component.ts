import { Component, inject, output } from '@angular/core';
import { ScrollPanelService } from '../../services/scroll-panel.service';

@Component({
  selector: 'app-data-hint-toast',
  host: {
    class: 'position-absolute top-0 start-0 w-100 d-flex justify-content-center p-2 pe-none',
    'aria-live': 'polite',
    'aria-atomic': 'true'
  },
  template: `
    @if (panel.dataHintVisible()) {
      <div class="toast show d-flex align-items-center text-bg-dark border-0 shadow pe-auto" data-bs-theme="dark">
        <div class="toast-body">
          Open <button type="button" class="btn btn-link text-white fw-bold p-0 align-baseline"
                       (click)="openData.emit()">Data</button> in the side panel to watch your model learn in real time.
        </div>
        <button type="button" class="btn-close me-3 flex-shrink-0" aria-label="Dismiss Data tip"
                (click)="panel.dismissDataHint()"></button>
      </div>
    }
  `
})
export class DataHintToastComponent {
  protected readonly panel = inject(ScrollPanelService);
  readonly openData = output<void>();
}
