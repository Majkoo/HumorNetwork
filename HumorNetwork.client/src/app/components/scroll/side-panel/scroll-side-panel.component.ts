import { NgTemplateOutlet } from '@angular/common';
import { afterRenderEffect, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ScrollPanelService } from '../../../services/scroll-panel.service';
import { PanelSettingsViewComponent } from './panel-settings-view.component';
import { PanelDataViewComponent } from './panel-data-view.component';
import { PanelLogsViewComponent } from './panel-logs-view.component';

type PanelView = 'settings' | 'data' | 'logs';

@Component({
  selector: 'app-scroll-side-panel',
  imports: [NgTemplateOutlet, PanelSettingsViewComponent, PanelDataViewComponent, PanelLogsViewComponent],
  templateUrl: './scroll-side-panel.component.html',
  styleUrl: './scroll-side-panel.component.scss'
})
export class ScrollSidePanelComponent {
  protected readonly panel = inject(ScrollPanelService);
  private readonly drawer = viewChild<ElementRef<HTMLDialogElement>>('drawer');
  readonly activeView = signal<PanelView>('settings');

  openData(): void {
    this.activeView.set('data');
    this.panel.dataOpened();
  }

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.drawer()?.nativeElement;
      if (!dialog) return;
      if (this.panel.open()) {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.close();
      }
    });
  }
}
