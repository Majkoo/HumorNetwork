import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { FaceModelService } from './services/face-model.service';

// Navigation-only proof of a working preview, including browsers without camera queries.
export const cameraReady = Symbol('cameraReady');

export const feedGuard: CanActivateFn = async route => {
  const router = inject(Router);
  // Start the download before the permission check. Detection retries failed preloads.
  void inject(FaceModelService).load().catch(() => undefined);
  if (route.routeConfig?.path === 'feed/setup' || router.currentNavigation()?.extras.info === cameraReady) {
    return true;
  }

  try {
    const permission = await navigator.permissions.query({ name: 'camera' as PermissionName });
    if (permission.state === 'granted') return true;
  } catch {
    // The setup button can still request access directly from a user gesture.
  }
  return router.parseUrl('/feed/setup');
};
