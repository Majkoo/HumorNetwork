// ---------------------------------------
// Email: quickapp@ebenmonney.com
// Templates: www.ebenmonney.com/templates
// (c) 2024 www.ebenmonney.com/mit-license
// ---------------------------------------

import { Routes } from '@angular/router';
import { feedGuard } from './feed.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent),
    title: 'Home'
  },
  { path: 'stats', redirectTo: 'stats/predictions', pathMatch: 'full' },
  { path: 'feed/stats', redirectTo: 'stats/predictions', pathMatch: 'full' },
  // Preserve old bookmarks without creating another feed session.
  { path: 'scroll/stats', redirectTo: 'stats/predictions', pathMatch: 'full' },
  {
    // Keep the paused run and its local services alive across Feed, Statistics and playback.
    path: '',
    loadComponent: () => import('./components/scroll/scroll.component').then(m => m.ScrollComponent),
    children: [
      { path: 'scroll', redirectTo: 'feed', pathMatch: 'full' },
      { path: 'scroll/run', redirectTo: 'feed', pathMatch: 'full' },
      { path: 'feed/setup', canActivate: [feedGuard], children: [], title: 'Camera setup' },
      { path: 'feed', canActivate: [feedGuard], children: [], title: 'Feed' },
      {
        path: 'stats/danger-zone',
        loadComponent: () => import('./components/scroll/statistics/danger-zone.component').then(m => m.DangerZoneComponent),
        title: 'Danger zone'
      },
      {
        path: '',
        loadComponent: () => import('./components/scroll/statistics/statistics.component').then(m => m.StatisticsComponent),
        children: [
          { path: 'stats/predictions', children: [], title: 'Best predictions', data: { statisticsView: 'predictions' } },
          { path: 'stats/historical', children: [], title: 'Best historical matches', data: { statisticsView: 'historical' } },
          { path: 'stats/preferences', children: [], title: 'Preference matrix', data: { statisticsView: 'preferences' } },
          {
            path: 'pair/:imageId/:soundId',
            loadComponent: () => import('./components/scroll/statistics/pair-player.component').then(m => m.PairPlayerComponent),
            title: 'Play pair'
          }
        ]
      }
    ]
  },
  {
    path: 'about',
    loadComponent: () => import('./components/about/about.component').then(m => m.AboutComponent),
    title: 'About'
  },
  { path: '**', redirectTo: '/' }
];
