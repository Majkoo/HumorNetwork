import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

const hintKey = 'humorNetwork.statisticsHintSeen';

@Injectable({ providedIn: 'root' })
export class ScrollPanelService {
  private readonly router = inject(Router);
  private readonly expanded = signal(true);
  readonly open = this.expanded.asReadonly();
  private readonly hintVisible = signal(false);
  readonly statisticsHintVisible = this.hintVisible.asReadonly();
  private hintOffered = false;

  get showingStatistics(): boolean {
    return this.router.url.startsWith('/scroll/stats') || this.showingPair;
  }

  get showingPair(): boolean {
    return this.router.url.startsWith('/pair/');
  }

  toggle(): void {
    this.expanded.update(open => !open);
  }

  offerStatisticsHint(): void {
    if (this.hintOffered || this.showingStatistics) return;
    this.hintOffered = true;
    // Remember the first display even if the user leaves without pressing Close.
    try {
      if (localStorage.getItem(hintKey)) return;
      localStorage.setItem(hintKey, '1');
    } catch {
      // When storage is blocked, still show at most once in this app session.
    }
    this.hintVisible.set(true);
  }

  dismissStatisticsHint(): void {
    this.hintVisible.set(false);
  }
}
