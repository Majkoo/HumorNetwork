import { afterRenderEffect, Component, ElementRef, inject, output, viewChild } from '@angular/core';
import Toast from 'bootstrap/js/src/toast.js';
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
      <div #tip class="toast text-bg-dark border-0" data-bs-theme="dark">
        <div class="d-flex align-items-center">
          <div class="toast-body">
            Open <button type="button" class="btn btn-link text-white fw-bold p-0 align-baseline"
                         (click)="openData.emit()">Data</button> in the side panel to watch your model learn in real time.
          </div>
          <button type="button" class="btn-close me-3 flex-shrink-0" aria-label="Dismiss Data tip"
                  data-bs-dismiss="toast"></button>
        </div>
      </div>
    }
  `
})
export class DataHintToastComponent {
  protected readonly panel = inject(ScrollPanelService);
  readonly openData = output<void>();
  private readonly tip = viewChild<ElementRef<HTMLElement>>('tip');

  constructor() {
    afterRenderEffect(onCleanup => {
      const element = this.tip()?.nativeElement;
      if (!element) return;
      const toast = new Toast(element, { delay: 8000, animation: false });
      const dismissed = () => this.panel.dismissDataHint();
      element.addEventListener('hidden.bs.toast', dismissed);
      toast.show();
      onCleanup(() => {
        element.removeEventListener('hidden.bs.toast', dismissed);
        toast.dispose();
      });
    });
  }
}
