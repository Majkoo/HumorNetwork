import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class ScrollPanelService {
  private readonly router = inject(Router);
  private readonly expanded = signal(true);
  readonly open = this.expanded.asReadonly();

  get showingStatistics(): boolean {
    return this.router.url.startsWith('/scroll/stats') || this.showingPair;
  }

  get showingPair(): boolean {
    return this.router.url.startsWith('/pair/');
  }

  toggle(): void {
    this.expanded.update(open => !open);
  }
}
