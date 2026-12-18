import { Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { NavigationEnd, NavigationStart, Router, RouterLink, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CameraPreviewComponent } from '../controls/camera-preview/camera-preview.component';
import { SmileStateService } from '../../services/smile-state.service';
import { ScrollSettingsService } from '../../services/scroll-settings.service';

@Component({
  selector: 'app-scroll',
  templateUrl: './scroll.component.html',
  styleUrl: './scroll.component.scss',
  imports: [CameraPreviewComponent, RouterLink, RouterOutlet],
  providers: [SmileStateService, ScrollSettingsService]
})
export class ScrollComponent {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly settingsService = inject(ScrollSettingsService);
  private readonly camera = viewChild(CameraPreviewComponent);
  private readonly cameraShell = viewChild<ElementRef<HTMLElement>>('cameraShell');
  private previousCameraRect: DOMRect | null = null;
  private cameraAnimation: Animation | null = null;

  get isSetup(): boolean {
    return this.router.url.split('?')[0] === '/scroll/setup';
  }

  get previewCollapsed(): boolean {
    return !this.isSetup && !this.settingsService.video().showPreview;
  }

  constructor() {
    this.router.events.pipe(
      takeUntilDestroyed()
    ).subscribe(event => {
      if (event instanceof NavigationStart) {
        const from = this.router.url.split('?')[0];
        const to = event.url.split('?')[0];
        const stageChange = (from === '/scroll/setup' && to === '/scroll/run') ||
          (from === '/scroll/run' && to === '/scroll/setup');
        this.previousCameraRect = stageChange
          ? this.cameraShell()?.nativeElement.getBoundingClientRect() ?? null
          : null;
        this.cameraAnimation?.cancel();
      }

      if (!(event instanceof NavigationEnd)) return;

      requestAnimationFrame(() => {
        if (this.destroyRef.destroyed) return;
        this.animateCamera();

        if (event.urlAfterRedirects.split('?')[0] !== '/scroll/run') return;
        const camera = this.camera();
        if (camera && !camera.isActive && !camera.isStarting) void camera.startCamera();
      });
    });
  }

  private animateCamera(): void {
    const before = this.previousCameraRect;
    this.previousCameraRect = null;
    const element = this.cameraShell()?.nativeElement;
    if (!before || !element || !this.settingsService.video().showPreview ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const after = element.getBoundingClientRect();
    if (!after.width || !after.height) return;

    const moveX = before.left - after.left;
    const moveY = before.top - after.top;
    const scaleX = before.width / after.width;
    const scaleY = before.height / after.height;
    this.cameraAnimation = element.animate(
      [
        { transform: `translate(${moveX}px, ${moveY}px) scale(${scaleX}, ${scaleY})` },
        { transform: 'none' }
      ],
      { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }
}

// The parent keeps the camera mounted while the child route changes.
@Component({ template: '' })
export class ScrollStageComponent {
}
