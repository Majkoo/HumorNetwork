import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-statistics-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="nav nav-underline flex-nowrap" aria-label="Statistics view">
      <a class="nav-link d-grid text-center" routerLink="/stats/predictions" routerLinkActive="active" ariaCurrentWhenActive="page">
        Best predictions
      </a>
      <a class="nav-link d-grid text-center" routerLink="/stats/historical" routerLinkActive="active" ariaCurrentWhenActive="page">
        Best historical matches
      </a>
      <a class="nav-link d-grid text-center" routerLink="/stats/preferences" routerLinkActive="active" ariaCurrentWhenActive="page">
        Preference matrix
      </a>
      <a class="nav-link d-grid text-center" routerLink="/stats/danger-zone" routerLinkActive="active" ariaCurrentWhenActive="page">
        Danger zone
      </a>
    </nav>
  `,
  styleUrl: './statistics-nav.component.scss'
})
export class StatisticsNavComponent {}
