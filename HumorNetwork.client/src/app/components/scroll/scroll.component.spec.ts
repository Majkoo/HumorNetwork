import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { LogsRepository } from '../../repositories/logs.repository';
import { ContentServingService } from '../../services/content-serving.service';
import { ScrollPanelService } from '../../services/scroll-panel.service';
import { ScrollSettingsService } from '../../services/scroll-settings.service';
import { SmileStateService } from '../../services/smile-state.service';
import { AudioPlaybackService } from './audio-settings/audio-playback.service';
import { ScrollRunComponent } from './scroll-run.component';
import { ScrollComponent } from './scroll.component';
import { ScrollSidePanelComponent } from './side-panel/scroll-side-panel.component';

describe('Statistics navigation', () => {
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
    await harness.navigateByUrl('/scroll/stats');
    expect(suggest).not.toHaveBeenCalled();
    expect(insert).not.toHaveBeenCalled();
  });

  it('starts on demand and preserves the same run and panel for a round trip', async () => {
    const insert = jasmine.createSpy('insert');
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
    TestBed.overrideProvider(ContentServingService, { useValue: {
      suggest, getSound: () => null,
      getImg: () => ({ id: 7, url: 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=' })
    } });

    const harness = await RouterTestingHarness.create('/scroll/stats');
    const page = harness.routeDebugElement!;
    const settled = async () => {
      await harness.fixture.whenStable();
      harness.detectChanges();
    };
    await settled();
    expect(suggest).not.toHaveBeenCalled();
    expect(page.queryAll(By.css('dd')).map(el => el.nativeElement.textContent)).toEqual(['2', '2.0 / 5']);

    await harness.navigateByUrl('/scroll/run');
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

    await harness.navigateByUrl('/scroll/stats');
    expect(page.query(By.css('.scroll-page')).nativeElement.hidden).toBeTrue();
    smile.update(1, 1);
    await harness.navigateByUrl('/scroll/run');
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
