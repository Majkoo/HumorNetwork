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

  it(`should have the 'QuickApp' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.appTitle).toEqual('QuickApp');
  });

  it('should render Loaded! in a h1 tag', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Loaded!');
  });

  it('keeps the statistics link beside the toggle even when the sidebar is collapsed', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const url = spyOnProperty(fixture.componentInstance.router, 'url', 'get').and.returnValue('/');
    const header = fixture.nativeElement.querySelector('#header') as HTMLElement;
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle')).toBeNull();
    expect(header.querySelector('.stats-link')).toBeNull();
    expect(header.querySelector('.fa-info-circle')).toBeTruthy();

    url.and.returnValue('/scroll/run');
    fixture.detectChanges();
    expect(header.querySelector('.fa-info-circle')).toBeNull();
    const button = header.querySelector<HTMLButtonElement>('.panel-toggle')!;
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    fixture.detectChanges();
    expect(TestBed.inject(ScrollPanelService).open()).toBeFalse();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    const stats = header.querySelector<HTMLAnchorElement>('.stats-link')!;
    expect(stats.getAttribute('aria-label')).toBe('Statistics');
    expect(stats.title).toBe('Statistics');
    expect(stats.pathname).toBe('/scroll/stats');
    expect(stats.nextElementSibling).toBe(button);

    url.and.returnValue('/scroll/stats');
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle')).toBeNull();
    expect(header.querySelector('.stats-link')).toBeNull();
    expect(header.querySelector<HTMLAnchorElement>('.back-to-scroll')?.pathname).toBe('/scroll/run');

    url.and.returnValue('/pair/1042/102777');
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle')).toBeNull();
    expect(header.querySelector<HTMLAnchorElement>('.back-to-scroll')?.pathname).toBe('/scroll/stats');

    url.and.returnValue('/scroll/run');
    fixture.detectChanges();
    expect(header.querySelector('.panel-toggle')?.getAttribute('aria-expanded')).toBe('false');
    const restored = header.querySelector<HTMLButtonElement>('.panel-toggle')!;
    restored.click();
    fixture.detectChanges();
    expect(restored.getAttribute('aria-expanded')).toBe('true');
  });
});
