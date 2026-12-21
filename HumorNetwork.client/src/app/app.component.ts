// ---------------------------------------
// Email: quickapp@ebenmonney.com
// Templates: www.ebenmonney.com/templates
// (c) 2024 www.ebenmonney.com/mit-license
// ---------------------------------------

import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { StatisticsHintComponent } from './components/scroll/statistics-hint/statistics-hint.component';
import { ScrollPanelService } from './services/scroll-panel.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, StatisticsHintComponent]
})
export class AppComponent {
  readonly router = inject(Router);
  protected readonly scrollPanel = inject(ScrollPanelService);
}
