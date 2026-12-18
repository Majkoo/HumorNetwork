// ---------------------------------------
// Email: quickapp@ebenmonney.com
// Templates: www.ebenmonney.com/templates
// (c) 2024 www.ebenmonney.com/mit-license
// ---------------------------------------

import { Routes } from '@angular/router';
import { AuthGuard } from './services/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent),
    title: 'Home'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent),
    title: 'Login'
  },
  {
    path: 'setup',
    redirectTo: 'scroll/setup',
    pathMatch: 'full'
  },
  {
    path: 'scroll',
    loadComponent: () => import('./components/scroll/scroll.component').then(m => m.ScrollComponent),
    children: [
      { path: '', redirectTo: 'run', pathMatch: 'full' },
      {
        path: 'setup',
        loadComponent: () => import('./components/scroll/scroll.component').then(m => m.ScrollStageComponent),
        title: 'Setup'
      },
      {
        path: 'run',
        loadComponent: () => import('./components/scroll/scroll-run.component').then(m => m.ScrollRunComponent),
        title: 'Scroll'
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
