import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-statistics-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav aria-label="Statistics view">
      <a class="d-grid text-center text-decoration-none py-2 px-0" routerLink="/stats/predictions" routerLinkActive="active" ariaCurrentWhenActive="page">
        Best predictions
      </a>
      <a class="d-grid text-center text-decoration-none py-2 px-0" routerLink="/stats/historical" routerLinkActive="active" ariaCurrentWhenActive="page">
        Best historical matches
      </a>
      <a class="d-grid text-center text-decoration-none py-2 px-0" routerLink="/stats/preferences" routerLinkActive="active" ariaCurrentWhenActive="page">
        Preference matrix
      </a>
      <a class="d-grid text-center text-decoration-none py-2 px-0" routerLink="/stats/danger-zone" routerLinkActive="active" ariaCurrentWhenActive="page">
        Danger zone
      </a>
    </nav>
  `,
  styleUrl: './statistics-nav.component.scss'
})
export class StatisticsNavComponent {}
