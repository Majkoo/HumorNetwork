// ---------------------------------------
// Email: quickapp@ebenmonney.com
// Templates: www.ebenmonney.com/templates
// (c) 2024 www.ebenmonney.com/mit-license
// ---------------------------------------

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent),
    title: 'Home'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent),
    title: 'Login'
  },
  { path: 'stats', redirectTo: 'stats/predictions', pathMatch: 'full' },
  { path: 'scroll/stats', redirectTo: 'stats/predictions', pathMatch: 'full' },
  {
    // Keep the paused run and its local services alive across Scroll, Statistics and playback.
    path: '',
    loadComponent: () => import('./components/scroll/scroll.component').then(m => m.ScrollComponent),
    children: [
      { path: 'scroll', redirectTo: 'scroll/run', pathMatch: 'full' },
      { path: 'scroll/run', children: [], title: 'Scroll' },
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
  {
    path: 'settings',
    loadComponent: () => import('./components/settings/settings.component').then(m => m.SettingsComponent),
    title: 'Settings'
  },
  {
    path: 'home',
    redirectTo: '/',
    pathMatch: 'full'
  },
  {
    path: '**',
    loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent),
    title: 'Page Not Found'
  }
];
