import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-statistics-nav',
  imports: [RouterLink, RouterLinkActive, TranslateModule],
  template: `
    <nav aria-label="Statistics view">
      <a routerLink="/stats/predictions" routerLinkActive="active" ariaCurrentWhenActive="page">
        {{ 'statistics.BestPredictions' | translate }}
      </a>
      <a routerLink="/stats/historical" routerLinkActive="active" ariaCurrentWhenActive="page">
        {{ 'statistics.BestHistoricalMatches' | translate }}
      </a>
      <a routerLink="/stats/preferences" routerLinkActive="active" ariaCurrentWhenActive="page">
        {{ 'statistics.PreferenceMatrix' | translate }}
      </a>
      <a routerLink="/stats/danger-zone" routerLinkActive="active" ariaCurrentWhenActive="page">
        Danger zone
      </a>
    </nav>
  `,
  styles: `
    :host { display: block; }
    nav { display: flex; gap: 1.5rem; margin: 1.75rem 0 1.25rem; }
    a {
      display: grid;
      place-items: center;
      text-align: center;
      text-decoration: none;
      border-bottom: 2px solid transparent;
      color: #565166;
      padding: .5rem 0;
      min-height: 44px;
      line-height: 1.25;
      text-wrap: balance;
      &:hover { color: var(--bs-dark); }
      &.active { color: var(--bs-dark); font-weight: 600; border-color: currentColor; }
      &:focus-visible { outline: 2px solid #7666d6; outline-offset: 2px; }
    }
    @media (min-width: 1001px) and (max-height: 960px) {
      nav { margin-bottom: .75rem; }
    }
    @media (max-width: 1000px) {
      nav { margin-block: 1rem; }
    }
    @media (max-width: 650px) {
      nav { display: grid; grid-template-columns: 1fr 1.15fr 1fr .8fr; gap: .5rem; }
      a { font-size: clamp(.75rem, 3.5vw, .95rem); overflow-wrap: anywhere; min-width: 0; }
    }
  `
})
export class StatisticsNavComponent {}
