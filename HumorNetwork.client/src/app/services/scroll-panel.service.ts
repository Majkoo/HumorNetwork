import { computed, inject, Injectable, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, fromEvent, map } from 'rxjs';

const dataHintKey = 'humorNetwork.dataHintSeen';
const dataHintImageCount = 3;
const dataHintDurationMs = 8000;
const hintKey = 'humorNetwork.statisticsHintSeen';
type StatisticsView = 'predictions' | 'historical' | 'preferences';

@Injectable({ providedIn: 'root' })
export class ScrollPanelService {
  // Shared with the header while the Feed route is alive, including trips to Statistics.
  readonly runStarted = signal(false);
  private readonly router = inject(Router);
  private readonly drawerBreakpoint = getComputedStyle(document.documentElement).getPropertyValue('--drawer-breakpoint').trim();
  private readonly narrowScreen = window.matchMedia(`(max-width: ${this.drawerBreakpoint})`);
  readonly mobile = toSignal(fromEvent<MediaQueryListEvent>(this.narrowScreen, 'change').pipe(
    map(event => event.matches)
  ), { initialValue: this.narrowScreen.matches });
  private readonly expanded = signal(true);
  // A modal must never follow the user to another route or replace the desktop preference.
  private readonly drawer = linkedSignal({
    source: () => [this.mobile(), this.router.lastSuccessfulNavigation()],
    computation: () => false
  });
  readonly open = computed(() => this.mobile() ? this.drawer() : this.expanded());
  private readonly hintVisible = signal(false);
  readonly statisticsHintVisible = this.hintVisible.asReadonly();
  private hintOffered = false;
  private imagesShown = 0;
  private dataHintSeen = false;
  private readonly dataHint = signal(false);
  readonly dataHintVisible = this.dataHint.asReadonly();
  private dataHintTimer?: ReturnType<typeof setTimeout>;

  // Pair URLs contain only media IDs. Keep the originating view through Play and Next pair.
  readonly statisticsView = toSignal(this.router.events.pipe(
    filter(event => event instanceof NavigationEnd && !this.showingPair),
    map((): StatisticsView => {
      let route = this.router.routerState.snapshot.root;
      while (route.firstChild) route = route.firstChild;
      return route.data['statisticsView'] ?? 'predictions';
    })
  ), { initialValue: 'predictions' as const });

  get showingStatistics(): boolean {
    return this.router.url.startsWith('/stats/') || this.showingPair;
  }

  get showingPair(): boolean {
    return this.router.url.startsWith('/pair/');
  }

  toggle(): void {
    const state = this.mobile() ? this.drawer : this.expanded;
    state.update(open => !open);
  }

  closeDrawer(): void {
    this.drawer.set(false);
  }

  imageShown(): void {
    if (this.dataHintSeen) return;
    this.imagesShown++;
    if (this.imagesShown !== dataHintImageCount || !this.rememberDataHint()) return;
    this.dataHint.set(true);
    this.dataHintTimer = setTimeout(() => this.dismissDataHint(), dataHintDurationMs);
  }

  // Opening Data independently also makes the introduction unnecessary.
  dataOpened(): void {
    this.rememberDataHint();
    this.dismissDataHint();
    if (!this.open()) this.toggle();
  }

  private rememberDataHint(): boolean {
    if (this.dataHintSeen) return false;
    this.dataHintSeen = true;
    try {
      if (localStorage.getItem(dataHintKey)) return false;
      localStorage.setItem(dataHintKey, '1');
    } catch {
      // The in-memory flag still prevents repeats when storage is disabled.
    }
    return true;
  }

  dismissDataHint(): void {
    clearTimeout(this.dataHintTimer);
    this.dataHint.set(false);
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

  resetStatisticsHint(): void {
    this.dismissStatisticsHint();
    this.hintOffered = false;
    try {
      localStorage.removeItem(hintKey);
    } catch {
      // The new session can still show the hint if storage is blocked.
    }
  }
}
