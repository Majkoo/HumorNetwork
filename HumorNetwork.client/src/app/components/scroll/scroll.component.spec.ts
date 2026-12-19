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
import { ScrollRunComponent } from './scroll-run.component';
import { ScrollComponent } from './scroll.component';
import { ScrollSidePanelComponent } from './side-panel/scroll-side-panel.component';

describe('Statistics navigation', () => {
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
