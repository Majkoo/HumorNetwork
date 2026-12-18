import { Component, signal } from '@angular/core';
import { PanelSettingsViewComponent } from './panel-settings-view.component';
import { PanelDataViewComponent } from './panel-data-view.component';
import { PanelLogsViewComponent } from './panel-logs-view.component';

type PanelView = 'settings' | 'data' | 'logs';

@Component({
  selector: 'app-scroll-side-panel',
  imports: [PanelSettingsViewComponent, PanelDataViewComponent, PanelLogsViewComponent],
  templateUrl: './scroll-side-panel.component.html',
  styleUrl: './scroll-side-panel.component.scss'
})
export class ScrollSidePanelComponent {
  readonly activeView = signal<PanelView>('settings');
}
