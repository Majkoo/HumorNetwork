// ---------------------------------------
// Email: quickapp@ebenmonney.com
// Templates: www.ebenmonney.com/templates
// (c) 2024 www.ebenmonney.com/mit-license
// ---------------------------------------

import { TestBed } from '@angular/core/testing';

import { appConfig } from './app.config';
import { AppComponent } from './app.component';
import { ScrollPanelService } from './services/scroll-panel.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      ...appConfig
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('links Home, Scroll and About from the public header', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.componentInstance.router.navigateByUrl('/about');
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(Array.from(root.querySelectorAll<HTMLAnchorElement>('#header a'), a => a.pathname))
      .toEqual(['/', '/scroll/run', '/about']);
    expect(root.querySelector('app-about h1')?.textContent).toContain('HumorNetwork');
  });

  it('updates the simulated smile on Home and resets it on revisiting', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = fixture.componentInstance.router;
    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const slider = root.querySelector<HTMLInputElement>('#demo-smile')!;
    const score = () => root.querySelector('app-home output')?.textContent?.trim();
    const initialScore = score();
    slider.value = '0';
    slider.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(score()).toBe('0 / 5');
    await router.navigateByUrl('/about');
    await router.navigateByUrl('/');
    await fixture.whenStable();
    expect(score()).toBe(initialScore);
  });

  it('redirects old account links and unknown pages to Home', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const router = fixture.componentInstance.router;
    for (const url of ['/login', '/settings', '/admin']) {
      await router.navigateByUrl('/about');
      await router.navigateByUrl(url);
      await fixture.whenStable();
      expect(router.url).withContext(url).toBe('/');
      expect(fixture.nativeElement.querySelector('app-home')).toBeTruthy();
    }
  });

  it('offers predictions once and leaves the statistics icon available after dismissal', () => {
    TestBed.inject(ScrollPanelService).runStarted.set(true);
    const fixture = TestBed.createComponent(AppComponent);
    spyOnProperty(fixture.componentInstance.router, 'url', 'get').and.returnValue('/scroll/run');
    const header = fixture.nativeElement.querySelector('#header') as HTMLElement;
    const panel = TestBed.inject(ScrollPanelService);
    fixture.detectChanges();
    const get = spyOn(Storage.prototype, 'getItem').and.returnValue(null);
    const set = spyOn(Storage.prototype, 'setItem');
    const stats = header.querySelector<HTMLAnchorElement>('.stats-link')!;
    expect(header.querySelector('app-statistics-hint')).toBeNull();
    panel.offerStatisticsHint();
    fixture.detectChanges();
    const hint = header.querySelector<HTMLElement>('app-statistics-hint')!;
    expect(hint.querySelector('a')!.pathname).toBe('/stats/predictions');
    expect(set).toHaveBeenCalledOnceWith('humorNetwork.statisticsHintSeen', '1');
    hint.querySelector('button')!.click();
    fixture.detectChanges();
    panel.offerStatisticsHint();
    fixture.detectChanges();
    expect(header.querySelector('app-statistics-hint')).toBeNull();
    expect(header.querySelector('.stats-link')).toBe(stats);

    get.and.returnValue('1');
    const reopened = TestBed.runInInjectionContext(() => new ScrollPanelService());
    reopened.offerStatisticsHint();
    expect(reopened.statisticsHintVisible()).toBeFalse();
  });

  it('dismisses the hint with Escape even with storage disabled and the panel closed', () => {
    const desktop = window.matchMedia('not all');
    spyOn(window, 'matchMedia').and.returnValue(desktop);
    TestBed.inject(ScrollPanelService).runStarted.set(true);
    const fixture = TestBed.createComponent(AppComponent);
    spyOnProperty(fixture.componentInstance.router, 'url', 'get').and.returnValue('/scroll/run');
    const panel = TestBed.inject(ScrollPanelService);
    const header = fixture.nativeElement.querySelector('#header') as HTMLElement;
    panel.toggle();
    fixture.detectChanges();
    spyOn(Storage.prototype, 'getItem').and.throwError('Storage unavailable');
    panel.offerStatisticsHint();
    fixture.detectChanges();
    const link = header.querySelector<HTMLAnchorElement>('app-statistics-hint a')!;
    link.focus();
    link.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(document.activeElement).toBe(header.querySelector('.stats-link'));
    expect(panel.open()).toBeFalse();
    expect(panel.statisticsHintVisible()).toBeFalse();
  });

  it('keeps the statistics link beside the toggle even when the sidebar is collapsed', () => {
    const desktop = window.matchMedia('not all');
    spyOn(window, 'matchMedia').and.returnValue(desktop);
    const fixture = TestBed.createComponent(AppComponent);
    const url = spyOnProperty(fixture.componentInstance.router, 'url', 'get').and.returnValue('/');
    const header = fixture.nativeElement.querySelector('#header') as HTMLElement;
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle')).toBeNull();
    expect(header.querySelector('.stats-link')).toBeNull();
    expect(header.querySelector('a[href="/about"]')).toBeTruthy();

    url.and.returnValue('/scroll/run');
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle, .stats-link')).toBeNull();
    TestBed.inject(ScrollPanelService).runStarted.set(true);
    fixture.detectChanges();
    expect(header.querySelector('a[href="/about"]')).toBeNull();
    const button = header.querySelector<HTMLButtonElement>('.panel-toggle')!;
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    fixture.detectChanges();
    expect(TestBed.inject(ScrollPanelService).open()).toBeFalse();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    const stats = header.querySelector<HTMLAnchorElement>('.stats-link')!;
    expect(stats.getAttribute('aria-label')).toBe('Statistics');
    expect(stats.title).toBe('Statistics');
    expect(stats.pathname).toBe('/stats/predictions');
    expect(stats.nextElementSibling).toBe(button);

    url.and.returnValue('/stats/preferences');
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle')).toBeNull();
    expect(header.querySelector('.stats-link')).toBeNull();
    expect(header.querySelector<HTMLAnchorElement>('.back-to-scroll')?.pathname).toBe('/scroll/run');

    url.and.returnValue('/pair/1042/102777');
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle')).toBeNull();
    expect(header.querySelector<HTMLAnchorElement>('.back-to-scroll')?.pathname).toBe('/stats/predictions');

    url.and.returnValue('/scroll/run');
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle')?.getAttribute('aria-expanded')).toBe('false');
    const restored = header.querySelector<HTMLButtonElement>('.panel-toggle')!;
    restored.click();
    fixture.detectChanges();
    expect(restored.getAttribute('aria-expanded')).toBe('true');
  });
});
