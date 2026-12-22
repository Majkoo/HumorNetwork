import { NgTemplateOutlet } from '@angular/common';
import { afterRenderEffect, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import Offcanvas from 'bootstrap/js/src/offcanvas.js';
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
  private readonly drawer = viewChild<ElementRef<HTMLElement>>('drawer');
  private readonly offcanvas = signal<Offcanvas | null>(null);
  readonly activeView = signal<PanelView>('settings');

  openData(): void {
    this.activeView.set('data');
    this.panel.dataOpened();
  }

  protected onHide(event: Event, drawer: HTMLElement): void {
    this.panel.closeDrawer();
    // A quick backdrop tap must let Bootstrap finish activating the focus trap before hiding.
    if (drawer.classList.contains('showing')) event.preventDefault();
  }

  constructor() {
    afterRenderEffect(onCleanup => {
      const element = this.drawer()?.nativeElement;
      if (!element) return;
      const drawer = new Offcanvas(element);
      this.offcanvas.set(drawer);
      const sync = () => {
        if (this.panel.open()) drawer.show();
        else drawer.hide();
      };
      const hidden = () => {
        if (this.panel.open()) drawer.show();
        else document.querySelector<HTMLElement>('[aria-controls="scroll-side-panel"]')?.focus({ preventScroll: true });
      };
      element.addEventListener('shown.bs.offcanvas', sync);
      element.addEventListener('hidden.bs.offcanvas', hidden);

      onCleanup(() => {
        this.offcanvas.set(null);
        element.removeEventListener('shown.bs.offcanvas', sync);
        element.removeEventListener('hidden.bs.offcanvas', hidden);
        // Bootstrap releases the body scroll lock at the end of the hide transition.
        if (!element.hasAttribute('aria-modal')) return drawer.dispose();
        element.addEventListener('hidden.bs.offcanvas', () => drawer.dispose(), { once: true });
        if (element.classList.contains('showing')) {
          element.addEventListener('shown.bs.offcanvas', () => drawer.hide(), { once: true });
        } else drawer.hide();
      });
    });

    afterRenderEffect(() => {
      const open = this.panel.open();
      const drawer = this.offcanvas();
      const element = this.drawer()?.nativeElement;
      if (!drawer || !element || element.matches('.showing, .hiding')) return;
      if (open) drawer.show();
      else drawer.hide();
    });
  }
}
