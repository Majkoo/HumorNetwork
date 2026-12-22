import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { CatalogIds, ContentPair } from '../../models/content.model';
import { LogsRepository } from '../../repositories/logs.repository';
import { AlertService, MessageSeverity } from '../../services/alert.service';
import { ContentApiService } from '../../services/content-api.service';
import { ContentServingService } from '../../services/content-serving.service';
import { FaceModelService } from '../../services/face-model.service';
import { LogsService } from '../../services/logs.service';
import { MlService } from '../../services/ml.service';
import { ScrollPanelService } from '../../services/scroll-panel.service';
import { ScrollSettingsService } from '../../services/scroll-settings.service';
import { SmileStateService } from '../../services/smile-state.service';
import { AudioPlaybackService } from './audio-settings/audio-playback.service';
import { DataHintToastComponent } from './data-hint-toast.component';
import { ScrollRunComponent } from './scroll-run.component';
import { ScrollComponent } from './scroll.component';
import { CameraPreviewComponent } from '../controls/camera-preview/camera-preview.component';
import { ScrollSidePanelComponent } from './side-panel/scroll-side-panel.component';

describe('Feed and Statistics navigation', () => {
  let permission: jasmine.Spy;
  beforeEach(() => {
    spyOn(FaceModelService.prototype, 'load').and.resolveTo(new Uint8Array());
    permission = spyOn(navigator.permissions, 'query').and.resolveTo({ state: 'prompt' } as PermissionStatus);
  });

  function grantCamera(): void {
    permission.and.resolveTo({ state: 'granted' });
    spyOn(CameraPreviewComponent.prototype, 'startCamera').and.callFake(async function (this: CameraPreviewComponent) {
      this.stage.set('ready');
    });
  }

  it('redirects existing bookmarks to the canonical feed and statistics routes', async () => {
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [provideRouter(routes), provideNoopAnimations(),
        { provide: LogsRepository, useValue: { read: async () => [] } }]
    });
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    for (const url of ['/scroll', '/scroll/run']) {
      await harness.navigateByUrl(url);
      expect(router.url).withContext(url).toBe('/feed/setup');
      expect(harness.routeNativeElement?.querySelector('#setup-title')).toBeTruthy();
    }
    await harness.navigateByUrl('/feed/stats');
    expect(router.url).toBe('/stats/predictions');
  });

  it('keeps the camera off until a user gesture when access is denied or queries are unsupported', async () => {
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [provideRouter(routes), provideNoopAnimations(),
        { provide: LogsRepository, useValue: { read: async () => [] } }]
    });
    const start = spyOn(CameraPreviewComponent.prototype, 'startCamera').and.resolveTo();
    const harness = await RouterTestingHarness.create('/stats/danger-zone');
    expect(FaceModelService.prototype.load).not.toHaveBeenCalled();
    permission.and.resolveTo({ state: 'denied' });
    await harness.navigateByUrl('/feed');
    expect(TestBed.inject(Router).url).toBe('/feed/setup');
    permission.and.rejectWith(new TypeError('Unsupported'));
    await harness.navigateByUrl('/feed');
    expect(TestBed.inject(Router).url).toBe('/feed/setup');
    expect(start).not.toHaveBeenCalled();
  });

  it('returns to setup if the camera fails after permission was granted', async () => {
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [provideRouter(routes), provideNoopAnimations(),
        { provide: LogsRepository, useValue: { read: async () => [] } }]
    });
    permission.and.resolveTo({ state: 'granted' });
    const start = spyOn(CameraPreviewComponent.prototype, 'startCamera').and.resolveTo();
    const harness = await RouterTestingHarness.create('/feed');
    await harness.fixture.whenStable();
    const page = harness.routeDebugElement!;
    expect(start).toHaveBeenCalledTimes(1);
    expect(page.query(By.css('#setup-title, app-scroll-run'))).toBeNull();
    page.query(By.directive(CameraPreviewComponent)).componentInstance.failed.emit();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/feed/setup');
    expect(page.query(By.css('#setup-title'))).toBeTruthy();
    expect(start).toHaveBeenCalledTimes(1);
  });

  it('waits for consent and a measured face, then keeps the same camera without logging practice', async () => {
    const insert = jasmine.createSpy();
    const suggest = jasmine.createSpy().and.resolveTo({ imageId: 7, soundId: null });
    const start = spyOn(CameraPreviewComponent.prototype, 'startCamera').and.resolveTo();
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [provideRouter(routes), provideNoopAnimations(),
        { provide: LogsRepository, useValue: { read: async () => [], insert } }]
    });
    TestBed.overrideProvider(ScrollSettingsService, { useValue: {
      video: () => ({ cameraEnabled: true, showPreview: false }), audio: () => ({ volume: 0 }),
      recommendations: () => ({ explorationRate: .45, targetSmile: null }), setVideoOption: jasmine.createSpy()
    } });
    TestBed.overrideProvider(ContentServingService, { useValue: {
      suggest, getSound: () => null,
      getImg: () => ({ id: 7, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=' })
    } });
    const harness = await RouterTestingHarness.create('/feed');
    harness.fixture.autoDetectChanges();
    await harness.fixture.whenStable();
    const page = harness.routeDebugElement!;
    const camera = () => page.query(By.directive(CameraPreviewComponent)).componentInstance as CameraPreviewComponent;
    const preview = camera();
    const primary = () => page.nativeElement.querySelector('button.btn-dark') as HTMLButtonElement;
    expect(TestBed.inject(Router).url).toBe('/feed/setup');
    expect(FaceModelService.prototype.load).toHaveBeenCalled();
    expect(start).not.toHaveBeenCalled();
    expect(suggest).not.toHaveBeenCalled();
    primary().click();
    preview.stage.set('ready');
    harness.detectChanges();
    expect(primary().disabled).toBeTrue();
    page.injector.get(SmileStateService).update(0, 0);
    harness.detectChanges();
    expect(primary().disabled).toBeFalse();
    primary().click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/feed');
    expect(camera()).toBe(preview);
    expect(start).toHaveBeenCalledTimes(1);
    expect(suggest).toHaveBeenCalledTimes(1);
    expect(insert).not.toHaveBeenCalled();
    await harness.navigateByUrl('/about');
    expect(preview.stage()).toBe('idle');
  });

  it('offers Data once after three displayed images and opens the collapsed panel from the tip', async () => {
    spyOn(Storage.prototype, 'getItem').and.returnValue(null);
    const save = spyOn(Storage.prototype, 'setItem');
    grantCamera();
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [provideRouter(routes), provideNoopAnimations(),
        { provide: LogsRepository, useValue: { read: async () => [], insert: jasmine.createSpy() } }]
    });
    TestBed.overrideProvider(ContentServingService, { useValue: {
      suggest: async () => ({ imageId: 7, soundId: null }), getSound: () => null,
      getImg: () => ({ id: 7, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=' })
    } });
    const panel = TestBed.inject(ScrollPanelService);
    if (panel.open()) panel.toggle();
    const harness = await RouterTestingHarness.create('/feed');
    await harness.fixture.whenStable();
    const page = harness.routeDebugElement!;
    const run = page.query(By.directive(ScrollRunComponent)).componentInstance as ScrollRunComponent;
    harness.detectChanges();
    await harness.fixture.whenStable();
    expect(run.current()).toBeTruthy();
    await run.onImageLoad(run.current()!);
    await run.onImageLoad(run.current()!);
    await run.next();
    run.onImageError(run.current()!);
    await run.next();
    await run.onImageLoad(run.current()!);
    expect(TestBed.inject(Router).url).toBe('/feed');
    expect(panel.dataHintVisible()).toBeFalse();
    await run.next();
    await run.onImageLoad(run.current()!);
    harness.detectChanges();
    expect(save).toHaveBeenCalledWith('humorNetwork.dataHintSeen', '1');
    page.query(By.css('.toast-body button')).nativeElement.click();
    expect(panel.open()).toBeTrue();
    expect(page.query(By.directive(ScrollSidePanelComponent)).componentInstance.activeView()).toBe('data');
    panel.imageShown();
    expect(panel.dataHintVisible()).toBeFalse();
  });

  it('dismisses the Data tip through the Bootstrap close button', () => {
    const fixture = TestBed.createComponent(DataHintToastComponent);
    const panel = TestBed.inject(ScrollPanelService);
    spyOn(Storage.prototype, 'getItem').and.returnValue(null);
    spyOn(Storage.prototype, 'setItem');
    for (let i = 0; i < 3; i++) panel.imageShown();
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.toast.show .btn-close').click();
    fixture.detectChanges();
    expect(panel.dataHintVisible()).toBeFalse();
    expect(fixture.nativeElement.querySelector('.toast')).toBeNull();
  });

  it('hides the tip automatically and never repeats it when storage is blocked', () => {
    const panel = TestBed.inject(ScrollPanelService);
    spyOn(Storage.prototype, 'getItem').and.throwError('Storage blocked');
    const fixture = TestBed.createComponent(DataHintToastComponent);
    jasmine.clock().install();
    try {
      for (let i = 0; i < 3; i++) panel.imageShown();
      fixture.detectChanges();
      const tip = fixture.nativeElement.querySelector('.toast.show') as HTMLElement;
      tip.dispatchEvent(new MouseEvent('mouseover'));
      jasmine.clock().tick(8000);
      expect(panel.dataHintVisible()).toBeTrue();
      tip.dispatchEvent(new MouseEvent('mouseout'));
      jasmine.clock().tick(8000);
      expect(panel.dataHintVisible()).toBeFalse();
      for (let i = 0; i < 3; i++) panel.imageShown();
      expect(panel.dataHintVisible()).toBeFalse();
    } finally {
      jasmine.clock().uninstall();
    }
  });

  it('skips the tip after a previous visit to Data or a saved introduction', () => {
    const get = spyOn(Storage.prototype, 'getItem').and.returnValue(null);
    spyOn(Storage.prototype, 'setItem');
    const panel = TestBed.inject(ScrollPanelService);
    panel.dataOpened();
    for (let i = 0; i < 4; i++) panel.imageShown();
    expect(panel.dataHintVisible()).toBeFalse();
    get.and.returnValue('1');
    const reopened = TestBed.runInInjectionContext(() => new ScrollPanelService());
    for (let i = 0; i < 4; i++) reopened.imageShown();
    expect(reopened.dataHintVisible()).toBeFalse();
  });

  it('warns about early predictions until 50 measured reactions, including measured zeros', async () => {
    const image = { id: 7, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=', vendorUrl: null };
    const sound = { id: 0, name: 'Huh?', url: 'huh.mp3' };
    const log = { imageId: image.id, imageUrl: image.url, soundId: sound.id, soundName: sound.name, peakSmile: 0 };
    const entries = signal([{ ...log, peakSmile: null as number | null }]);
    TestBed.configureTestingModule({ imports: [ScrollComponent], providers: [provideRouter(routes)] });
    TestBed.overrideProvider(LogsService, { useValue: { entries, ready: Promise.resolve() } });
    TestBed.overrideProvider(ContentServingService, { useValue: {
      bestPairs: async () => [{ image, sound, predictedSmile: 3, seen: true }]
    } });
    const harness = await RouterTestingHarness.create('/stats/predictions');
    harness.fixture.autoDetectChanges();
    await harness.fixture.whenStable();
    const note = () => harness.routeNativeElement!.querySelector('.sample-note');
    expect(note()).toBeNull();

    entries.update(logs => [log, ...logs]);
    await harness.fixture.whenStable();
    expect(note()!.querySelector('strong')!.textContent).toBe('1 reaction');
    expect(note()!.textContent).toContain('With so little data, predictions may be inaccurate.');

    entries.update(logs => [...Array(48).fill(log), ...logs]);
    await harness.navigateByUrl('/stats/historical');
    await harness.fixture.whenStable();
    expect(note()!.textContent).toContain('49 reactions');
    expect(note()!.textContent).toContain('With so few reactions, one smile can change the ranking.');

    await harness.navigateByUrl('/stats/predictions');
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement!.querySelector('.featured')).not.toBeNull();
    expect(note()!.textContent).toContain('With so little data, predictions may be inaccurate.');
    entries.update(logs => [log, ...logs]);
    await harness.fixture.whenStable();
    expect(note()).toBeNull();
  });

  it('opens historical matches directly without starting Feed or ranking the catalog', async () => {
    const log = {
      imageId: 7, imageUrl: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=',
      soundId: 0, soundName: 'Huh?', peakSmile: 4
    };
    const bestPairs = jasmine.createSpy('bestPairs').and.resolveTo([]);
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [
        provideRouter(routes),
        { provide: LogsRepository, useValue: { read: async () => Array(20).fill(log) } }
      ]
    });
    TestBed.overrideProvider(ContentServingService, { useValue: { bestPairs } });

    const harness = await RouterTestingHarness.create('/stats/historical');
    harness.fixture.autoDetectChanges();
    await harness.fixture.whenStable();
    const page = harness.routeNativeElement!;
    expect(page.querySelector('app-scroll-run, app-camera-preview')).toBeNull();
    expect(page.querySelector<HTMLAnchorElement>('nav a[aria-current="page"]')!.pathname).toBe('/stats/historical');
    expect(page.querySelector('.featured .score')!.textContent).toContain('4.00');
    expect(bestPairs).not.toHaveBeenCalled();

    await harness.navigateByUrl('/stats/predictions');
    await harness.fixture.whenStable();
    expect(bestPairs).toHaveBeenCalledTimes(1);
    expect(page.querySelector('.featured')).toBeNull();
  });

  it('opens measured matches before training and keeps playback in historical order', async () => {
    const url = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
    const image = { id: 7, url, vendorUrl: null };
    const sound = { id: 0, name: 'Huh?', url: 'huh.mp3' };
    const log = { imageId: 7, imageUrl: url, soundId: 0, soundName: 'Huh?', peakSmile: 4, predictedSmile: 1 };
    const resolvePair = jasmine.createSpy().and.resolveTo({ pair: { image, sound }, next: null });
    const bestPairs = jasmine.createSpy();
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [
        provideRouter(routes),
        { provide: LogsRepository, useValue: {
          read: async () => [log, log, { ...log, soundId: 2, soundName: 'Boom', peakSmile: 5 }]
        } }
      ]
    });
    TestBed.overrideProvider(ContentServingService, { useValue: {
      resolvePair, bestPairs, predictionFor: async () => null
    } });
    spyOn(AudioPlaybackService.prototype, 'play').and.resolveTo(true);

    const harness = await RouterTestingHarness.create('/stats');
    harness.fixture.autoDetectChanges();
    await harness.fixture.whenStable();
    const page = harness.routeNativeElement!;
    const tabs = page.querySelectorAll<HTMLAnchorElement>('nav a');
    expect(TestBed.inject(Router).url).toBe('/stats/predictions');
    expect(Array.from(tabs, tab => tab.pathname)).toEqual([
      '/stats/predictions', '/stats/historical', '/stats/preferences', '/stats/danger-zone'
    ]);
    expect(tabs[0].getAttribute('aria-current')).toBe('page');
    tabs[1].click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/stats/historical');
    expect(page.querySelectorAll('.pairs li').length).toBe(2);
    expect(page.querySelector('.featured .score')!.textContent).toContain('4.00');
    expect(page.querySelector('.new')).toBeNull();
    expect(bestPairs).not.toHaveBeenCalled();
    const play = page.querySelector<HTMLAnchorElement>('.featured a')!;
    expect(play.pathname).toBe('/pair/7/0');
    play.click();
    await harness.fixture.whenStable();
    expect(page.querySelector<HTMLAnchorElement>('.next a')!.pathname).toBe('/pair/7/2');
    expect(TestBed.inject(ScrollPanelService).statisticsView()).toBe('historical');
    await harness.navigateByUrl('/stats/historical');
    await harness.fixture.whenStable();
    expect(tabs[1].getAttribute('aria-current')).toBe('page');
    expect(document.activeElement).toBe(play);
  });

  it('compares sounds for one image and restores the selected cell after playback', async () => {
    const url = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
    const images = new Map([7, 8].map(id => [id, { id, url, vendorUrl: null }]));
    const sounds = new Map(['Huh?', 'Boom', 'Bell'].map((name, id) => [id, { id, name, url: name + '.mp3' }]));
    const predictionsFor = jasmine.createSpy().and.callFake(async (_ids: CatalogIds, pairs: ContentPair[]) =>
      pairs.map(({ imageId, soundId }) => (imageId === 7 ? [0, 2.7, null] : [1, 5, 2])[Number(soundId)]));
    const insert = jasmine.createSpy();
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [
        provideRouter(routes),
        { provide: LogsRepository, useValue: {
          read: async () => [
            { imageId: 8, soundId: 0, soundName: 'Huh?', peakSmile: 5 },
            { imageId: 7, soundId: 1, soundName: 'Boom', peakSmile: 4 },
            { imageId: 7, soundId: 1, soundName: 'Boom', peakSmile: 4 }
          ], insert
        } }
      ]
    });
    TestBed.overrideProvider(ContentApiService, { useValue: { loadCatalog: async () => ({ images, sounds }) } });
    TestBed.overrideProvider(MlService, { useValue: { predictionsFor, training: () => ({ phase: 'loading' }) } });
    TestBed.overrideProvider(ScrollSettingsService, { useValue: {
      video: () => ({ cameraEnabled: false }), audio: () => ({ volume: 20 })
    } });
    const play = spyOn(AudioPlaybackService.prototype, 'play').and.resolveTo(true);

    const harness = await RouterTestingHarness.create('/scroll/stats');
    const page = harness.routeNativeElement!;
    harness.fixture.autoDetectChanges();
    const settled = () => harness.fixture.whenStable();
    await settled();
    expect(TestBed.inject(Router).url).toBe('/stats/predictions');
    expect(page.querySelector('table')).toBeNull();
    const top = page.querySelectorAll('aside li:first-child .item-title');
    expect(Array.from(top, item => item.textContent)).toEqual(['#7', 'Boom']);
    page.querySelector<HTMLAnchorElement>('nav a[href="/stats/preferences"]')!.click();
    await settled();
    expect(TestBed.inject(Router).url).toBe('/stats/preferences');
    expect(page.querySelector('tbody th')!.textContent).toContain('#7');
    expect(page.querySelector('thead th:nth-child(2)')!.textContent).toContain('Boom');
    const [high, zero, missing, , low, middle] = page.querySelectorAll<HTMLButtonElement>('td button');
    const panel = page.querySelector('app-matrix-selection')!;
    expect(high.textContent).toContain('2.70');
    expect(zero.textContent).toContain('0.00');
    expect(missing.textContent).toContain('—');
    expect(panel.textContent).toContain('2.7 points higher');
    low.click();
    await settled();
    expect(panel.textContent).toContain('4 points lower');
    middle.click();
    await settled();
    expect(panel.textContent).toContain('1 point higher');
    missing.click();
    await settled();
    expect(panel.textContent).toContain('No prediction');
    expect(panel.querySelector('a')!.pathname).toBe('/pair/7/2');
    zero.click();
    await settled();
    expect(panel.textContent).toContain('2.7 points lower');
    expect(panel.querySelector('a')!.pathname).toBe('/pair/7/0');
    expect(predictionsFor).toHaveBeenCalledTimes(1);
    panel.querySelector('a')!.click();
    await settled();
    expect(page.querySelector('app-pair-playback')).not.toBeNull();
    expect(TestBed.inject(ScrollPanelService).statisticsView()).toBe('preferences');
    await harness.navigateByUrl('/stats/preferences');
    await settled();
    expect(page.querySelector('td button[aria-pressed=true]')).toBe(zero);
    expect(document.activeElement).toBe(zero);

    missing.click();
    await settled();
    expect(page.querySelector('app-pair-playback')).toBeNull();
    missing.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await settled();
    expect(TestBed.inject(Router).url).toBe('/pair/7/2');
    page.querySelector<HTMLImageElement>('.frame img')!.dispatchEvent(new Event('load'));
    expect(play).toHaveBeenCalledWith('Bell.mp3', true);
    await harness.navigateByUrl('/stats/preferences');
    await settled();
    expect(document.activeElement).toBe(missing);
    expect(insert).not.toHaveBeenCalled();
  });

  it('opens a shared pair without a model, waits for Play and never records replays', async () => {
    const insert = jasmine.createSpy('insert');
    const play = spyOn(AudioPlaybackService.prototype, 'play').and.resolveTo(true);
    const image = { id: 7, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=', vendorUrl: null };
    const sound = { id: 0, name: 'Huh?', url: 'huh.mp3' };
    const resolvePair = jasmine.createSpy().and.resolveTo({ pair: { image, sound }, next: null });
    const suggest = jasmine.createSpy();
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [
        provideRouter(routes),
        { provide: LogsRepository, useValue: { read: async () => [], insert } }
      ]
    });
    TestBed.overrideProvider(ScrollSettingsService, { useValue: {
      video: () => ({ cameraEnabled: true }), audio: () => ({ volume: 20 })
    } });
    TestBed.overrideProvider(ContentServingService, { useValue: {
      resolvePair, suggest, predictionFor: async () => null
    } });
    const harness = await RouterTestingHarness.create('/pair/7/0');
    await harness.fixture.whenStable();
    harness.detectChanges();
    const page = harness.routeNativeElement!;
    expect(resolvePair).toHaveBeenCalledOnceWith('7', '0');
    expect(page.querySelector('app-camera-preview')).toBeNull();
    expect(page.querySelector('app-scroll-run')).toBeNull();
    page.querySelector<HTMLImageElement>('.frame img')!.dispatchEvent(new Event('load'));
    harness.detectChanges();
    expect(play).not.toHaveBeenCalled();
    const button = page.querySelector<HTMLButtonElement>('button.play')!;
    for (let i = 0; i < 3; i++) {
      button.click();
      await harness.fixture.whenStable();
      harness.detectChanges();
    }
    expect(play).toHaveBeenCalledTimes(3);
    expect(play).toHaveBeenCalledWith('huh.mp3', true);
    expect(TestBed.inject(ScrollPanelService).statisticsView()).toBe('predictions');
    await harness.navigateByUrl('/stats/predictions');
    expect(suggest).not.toHaveBeenCalled();
    expect(insert).not.toHaveBeenCalled();
  });

  it('only resets from Danger zone after confirmation and discards the paused run', async () => {
    const insert = jasmine.createSpy('insert');
    const reset = jasmine.createSpy('reset').and.rejectWith(new Error('Storage unavailable'));
    const suggest = jasmine.createSpy('suggest').and.resolveTo({
      imageId: 7, soundId: null, baselineSmile: 2, predictedSmile: 2, predictor: 'baseline', strategy: 'discovery'
    });
    const bestPairs = jasmine.createSpy('bestPairs');
    const image = { id: 7, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=', vendorUrl: null };
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [
        provideRouter(routes),
        provideNoopAnimations(),
        { provide: LogsRepository, useValue: {
          read: async () => [{ peakSmile: 0 }, { peakSmile: null }], insert, resetLearningData: reset
        } }
      ]
    });
    TestBed.overrideProvider(ScrollSettingsService, { useValue: {
      video: () => ({ cameraEnabled: false }), audio: () => ({ volume: 0 }),
      recommendations: () => ({ explorationRate: .45, targetSmile: null })
    } });
    TestBed.overrideProvider(ContentServingService, { useValue: {
      suggest, bestPairs, getImg: () => image, getSound: () => null
    } });
    spyOn(console, 'error');
    const showError = spyOn(TestBed.inject(AlertService), 'showStickyMessage').and.callThrough();
    const clearHint = spyOn(TestBed.inject(ScrollPanelService), 'resetStatisticsHint');
    const harness = await RouterTestingHarness.create('/stats/danger-zone');
    harness.fixture.autoDetectChanges();
    const settled = () => harness.fixture.whenStable();
    await settled();
    const page = harness.routeNativeElement!;
    expect(page.querySelector('app-statistics, app-scroll-run, app-camera-preview')).toBeNull();
    expect(Array.from(page.querySelectorAll('dd'), el => el.textContent)).toEqual(['2', '1']);
    expect(bestPairs).not.toHaveBeenCalled();
    expect(suggest).not.toHaveBeenCalled();

    grantCamera();
    await harness.navigateByUrl('/feed');
    await settled();
    const run = () => harness.routeDebugElement!.query(By.directive(ScrollRunComponent)).componentInstance as ScrollRunComponent;
    const previous = run();
    await previous.onImageLoad(previous.current()!);
    harness.routeDebugElement!.injector.get(SmileStateService).update(1, 1);
    await harness.navigateByUrl('/stats/predictions');
    await settled();
    expect(page.querySelector('app-danger-zone, .modal.show')).toBeNull();
    page.querySelector<HTMLAnchorElement>('nav a[href="/stats/danger-zone"]')!.click();
    await settled();
    const launch = page.querySelector<HTMLButtonElement>('[aria-haspopup="dialog"]')!;
    const dialog = page.querySelector<HTMLElement>('app-danger-zone .modal')!;
    launch.click();
    expect(dialog.classList.contains('show')).toBeTrue();
    dialog.querySelector('button')!.click();
    expect(reset).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(launch);
    launch.click();
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(document.querySelector('.modal-backdrop')).toBeNull();
    expect(document.body.classList.contains('modal-open')).toBeFalse();

    launch.click();
    const confirm = dialog.querySelector<HTMLButtonElement>('.btn-danger')!;
    confirm.click();
    await settled();
    expect(dialog.classList.contains('show')).toBeFalse();
    expect(showError).toHaveBeenCalledTimes(1);
    expect(showError.calls.mostRecent().args[2]).toBe(MessageSeverity.error);
    expect(page.querySelector('app-danger-zone [role="alert"]')?.textContent).toContain('Your data is unchanged');
    expect(run()).toBe(previous);
    expect(clearHint).not.toHaveBeenCalled();
    let finish!: () => void;
    reset.and.returnValue(new Promise<void>(resolve => finish = resolve));
    launch.click();
    confirm.click();
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(dialog.classList.contains('show')).toBeTrue();
    const hidden = new Promise(resolve => dialog.addEventListener('hidden.bs.modal', resolve, { once: true }));
    finish();
    await hidden;
    await settled();
    expect(dialog.classList.contains('show')).toBeFalse();
    expect(clearHint).toHaveBeenCalledTimes(1);
    expect(page.querySelector('app-danger-zone [role="alert"]')).toBeNull();
    expect(page.querySelector('app-scroll-run')).toBeNull();
    expect(Array.from(page.querySelectorAll('dd'), el => el.textContent)).toEqual(['0', '0']);
    await harness.navigateByUrl('/feed');
    await settled();
    expect(run()).not.toBe(previous);
    expect(suggest).toHaveBeenCalledTimes(2);
    expect(insert).not.toHaveBeenCalled();
  });

  it('keeps the phone drawer separate from desktop and closes it on navigation without advancing', async () => {
    const screen = window.matchMedia('all');
    spyOn(window, 'matchMedia').and.returnValue(screen);
    const suggest = jasmine.createSpy().and.resolveTo({
      imageId: 7, soundId: null, baselineSmile: 2, predictedSmile: 2, predictor: 'baseline', strategy: 'discovery'
    });
    const insert = jasmine.createSpy();
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [provideRouter(routes), provideNoopAnimations(), { provide: LogsRepository, useValue: { read: async () => [], insert } }]
    });
    TestBed.overrideProvider(ScrollSettingsService, { useValue: {
      setVideoOption: jasmine.createSpy(), video: () => ({ cameraEnabled: false }), audio: () => ({ volume: 0 }),
      recommendations: () => ({ explorationRate: .45, targetSmile: null })
    } });
    TestBed.overrideProvider(ContentServingService, { useValue: {
      suggest, getSound: () => null,
      getImg: () => ({ id: 7, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=' })
    } });
    const harness = await RouterTestingHarness.create('/feed');
    harness.fixture.autoDetectChanges();
    const settled = async () => {
      await harness.fixture.whenStable();
      const drawer = harness.routeNativeElement!.querySelector('.offcanvas');
      if (drawer?.matches('.showing, .hiding')) {
        const event = drawer.classList.contains('showing') ? 'shown' : 'hidden';
        await new Promise(resolve => drawer.addEventListener(event + '.bs.offcanvas', resolve, { once: true }));
        await harness.fixture.whenStable();
      }
    };
    await settled();
    const page = harness.routeNativeElement!;
    expect(page.querySelector('app-scroll-run')).toBeNull();
    expect(suggest).not.toHaveBeenCalled();
    const preview = harness.routeDebugElement!.query(By.directive(CameraPreviewComponent)).componentInstance as CameraPreviewComponent;
    preview.stage.set('ready');
    harness.routeDebugElement!.injector.get(SmileStateService).update(0, 0);
    harness.detectChanges();
    page.querySelector<HTMLButtonElement>('button.btn-dark')!.click();
    await settled();
    expect(page.querySelector('app-camera-preview')).not.toBeNull();
    const panel = TestBed.inject(ScrollPanelService);
    const drawer = () => page.querySelector<HTMLElement>('app-scroll-side-panel .offcanvas')!;
    expect(panel.open()).toBeFalse();
    panel.toggle();
    await settled();
    expect(drawer().classList.contains('show')).toBeTrue();
    drawer().querySelector<HTMLButtonElement>('.panel-switcher button:nth-child(2)')!.click();
    page.querySelector<HTMLElement>('.offcanvas-backdrop')!.dispatchEvent(new MouseEvent('mousedown'));
    await settled();
    expect(drawer().classList.contains('show')).toBeFalse();
    panel.toggle();
    await settled();
    expect(drawer().querySelector('app-panel-data-view')).not.toBeNull();
    drawer().querySelector<HTMLButtonElement>('.close-drawer')!.click();
    await settled();
    expect(panel.open()).toBeFalse();
    panel.toggle();
    await settled();
    drawer().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await settled();
    expect(panel.open()).toBeFalse();
    expect(document.body.style.overflow).not.toBe('hidden');
    screen.dispatchEvent(new MediaQueryListEvent('change', { matches: false }));
    await settled();
    expect(panel.open()).toBeTrue();
    expect(drawer()).toBeNull();
    screen.dispatchEvent(new MediaQueryListEvent('change', { matches: true }));
    await settled();
    expect(panel.open()).toBeFalse();
    panel.toggle();
    await settled();
    await harness.navigateByUrl('/stats/historical');
    await settled();
    expect(drawer().classList.contains('show')).toBeFalse();
    expect(suggest).toHaveBeenCalledTimes(1);
    expect(insert).not.toHaveBeenCalled();
  });

  it('starts on demand and preserves the same run and panel for a round trip', async () => {
    const desktop = window.matchMedia('not all');
    spyOn(window, 'matchMedia').and.returnValue(desktop);
    const insert = jasmine.createSpy('insert');
    const training = signal<ReturnType<MlService['training']>>({ phase: 'warmup', samples: 2, pending: 2 });
    const suggest = jasmine.createSpy('suggest').and.resolveTo({
      imageId: 7, soundId: null, baselineSmile: 2, predictedSmile: 2, predictor: 'baseline', strategy: 'discovery'
    });
    TestBed.configureTestingModule({
      imports: [ScrollComponent],
      providers: [
        provideRouter(routes),
        { provide: LogsRepository, useValue: {
          read: async () => [{ peakSmile: 0 }, { peakSmile: null }, { peakSmile: 4 }], insert
        } }
      ]
    });
    TestBed.overrideProvider(ScrollSettingsService, { useValue: {
      video: () => ({ cameraEnabled: false }), audio: () => ({ volume: 0 }),
      recommendations: () => ({ explorationRate: .45, targetSmile: null })
    } });
    TestBed.overrideProvider(MlService, { useValue: { training } });
    TestBed.overrideProvider(ContentServingService, { useValue: {
      suggest, getSound: () => null,
      getImg: () => ({ id: 7, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=' })
    } });

    const harness = await RouterTestingHarness.create('/stats/predictions');
    const page = harness.routeDebugElement!;
    const settled = async () => {
      await harness.fixture.whenStable();
      harness.detectChanges();
    };
    await settled();
    expect(suggest).not.toHaveBeenCalled();
    expect(page.queryAll(By.css('dd')).map(el => el.nativeElement.textContent)).toEqual(['2', '2.0 / 5']);

    grantCamera();
    await harness.navigateByUrl('/feed');
    await settled();
    const run = page.query(By.directive(ScrollRunComponent)).componentInstance as ScrollRunComponent;
    const side = page.query(By.directive(ScrollSidePanelComponent)).componentInstance as ScrollSidePanelComponent;
    const content = run.current()!;
    await run.onImageLoad(content);
    const smile = page.injector.get(SmileStateService);
    smile.update(.6, .6);
    side.activeView.set('data');
    const panel = TestBed.inject(ScrollPanelService);
    panel.toggle();
    const offer = spyOn(panel, 'offerStatisticsHint');
    training.set({ phase: 'training', samples: 20, pending: 0 });
    harness.detectChanges();
    expect(offer).not.toHaveBeenCalled();
    training.set({ phase: 'ready', samples: 20, pending: 0, firstTraining: true });
    harness.detectChanges();
    expect(offer).toHaveBeenCalledTimes(1);
    expect(run.current()).toBe(content);
    expect(insert).not.toHaveBeenCalled();

    await harness.navigateByUrl('/stats/historical');
    expect(page.query(By.css('.scroll-page')).nativeElement.hidden).toBeTrue();
    smile.update(1, 1);
    await harness.navigateByUrl('/feed');
    await settled();
    expect(page.query(By.directive(ScrollRunComponent)).componentInstance).toBe(run);
    expect(run.current()).toBe(content);
    expect(suggest).toHaveBeenCalledTimes(1);
    expect(panel.open()).toBeFalse();
    expect(page.query(By.directive(ScrollSidePanelComponent)).componentInstance.activeView()).toBe('data');
    expect(insert).not.toHaveBeenCalled();
    await run.next();
    expect(insert).toHaveBeenCalledOnceWith(jasmine.objectContaining({ imageId: 7, peakSmile: 3 }));
  });
});
