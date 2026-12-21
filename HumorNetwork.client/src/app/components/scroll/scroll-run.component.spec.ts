import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { LogsRepository } from '../../repositories/logs.repository';
import { ContentApiService } from '../../services/content-api.service';
import { ContentServingService } from '../../services/content-serving.service';
import { LogsService } from '../../services/logs.service';
import { MlService } from '../../services/ml.service';
import { ScrollSettingsService } from '../../services/scroll-settings.service';
import { SmileStateService } from '../../services/smile-state.service';
import { AudioPlaybackService } from './audio-settings/audio-playback.service';
import { ScrollRunComponent } from './scroll-run.component';
import { RunReactionService } from './run-reaction.service';

describe('Scroll content and reaction collection', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<ScrollRunComponent>;
  let component: ScrollRunComponent;
  let audio: jasmine.SpyObj<AudioPlaybackService>;
  let smile: SmileStateService;
  let logs: LogsService;

  beforeEach(() => {
    audio = jasmine.createSpyObj('audio', ['play', 'pause', 'resume', 'stop', 'volume']);
    audio.volume.and.returnValue(20);
    audio.play.and.resolveTo(true);
    audio.resume.and.resolveTo(true);
    TestBed.configureTestingModule({
      imports: [ScrollRunComponent],
      providers: [
        provideHttpClient(), provideHttpClientTesting(),
        ContentApiService, ContentServingService, MlService, SmileStateService, LogsService, RunReactionService,
        ScrollSettingsService,
        { provide: LogsRepository, useValue: { read: async () => [], insert: jasmine.createSpy() } },
        { provide: AudioPlaybackService, useValue: audio }
      ]
    });
    http = TestBed.inject(HttpTestingController);
    smile = TestBed.inject(SmileStateService);
    logs = TestBed.inject(LogsService);
    fixture = TestBed.createComponent(ScrollRunComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => http.verify());

  async function load() {
    const next = component.next();
    http.expectOne(environment.cdnUrl + '/images.json').flush([{ id: 8, 'img-url': '/a.jpg' }]);
    http.expectOne(environment.cdnUrl + '/sounds.json').flush([{ id: 's', 'sound-url': '/s.mp3', name: 'S' }]);
    await next;
    return component.current()!;
  }

  it('advances once per upward swipe and ignores short, sideways, downward and interrupted gestures', async () => {
    fixture.detectChanges();
    http.expectOne(environment.cdnUrl + '/images.json').flush([{ id: 8, 'img-url': '/a.jpg' }]);
    http.expectOne(environment.cdnUrl + '/sounds.json').flush([]);
    await fixture.whenStable();
    const stage = fixture.nativeElement.querySelector('.image-host') as HTMLElement;
    const touch = (x: number, y: number, identifier = 1) =>
      new Touch({ target: stage, identifier, clientX: x, clientY: y });
    const start = () => stage.dispatchEvent(new TouchEvent('touchstart', { touches: [touch(120, 300)] }));
    const end = (x: number, y: number) =>
      stage.dispatchEvent(new TouchEvent('touchend', { changedTouches: [touch(x, y)] }));
    const advance = spyOn(component, 'next').and.callThrough();
    start();
    end(120, 280);
    start();
    end(225, 220);
    start();
    end(120, 410);
    start();
    stage.dispatchEvent(new TouchEvent('touchcancel'));
    end(120, 100);
    start();
    stage.dispatchEvent(new TouchEvent('touchmove', { touches: [touch(120, 220), touch(200, 200, 2)] }));
    end(120, 100);
    expect(advance).not.toHaveBeenCalled();

    start();
    const move = new TouchEvent('touchmove', { cancelable: true, touches: [touch(130, 200)] });
    stage.dispatchEvent(move);
    expect(move.defaultPrevented).toBeTrue();
    end(143, 125);
    expect(advance).toHaveBeenCalledTimes(1);
    await advance.calls.mostRecent().returnValue;
    start();
    component.paused = true;
    end(120, 100);
    expect(advance).toHaveBeenCalledTimes(1);
  });

  it('resolves both assets from one suggestion and measures only after image load', async () => {
    const content = await load();
    expect(content.image.url).toBe(environment.cdnUrl + '/a.jpg');
    expect(audio.play).not.toHaveBeenCalled();
    smile.update(1, 1);
    await component.onImageLoad(content);
    expect(audio.play).toHaveBeenCalledOnceWith(environment.cdnUrl + '/s.mp3');
    smile.update(0.8, 0.8);
    smile.update(0.2, 0.2);
    await component.next();
    expect(logs.entries().length).toBe(1);
    expect(logs.entries()[0]).toEqual(jasmine.objectContaining({
      imageId: 8, soundId: 's', peakSmile: 4, predictedSmile: 2.5, baselineSmile: 2.5, absoluteError: 1.5
    }));
    expect(component.current()?.suggestion.predictedSmile).toBe(4);
    await component.onImageLoad(component.current()!);
    fixture.destroy();
    expect(logs.entries()[0].peakSmile).toBeNull();
    expect(logs.entries()[0].absoluteError).toBeNull();
    expect(TestBed.inject(LogsRepository).insert).toHaveBeenCalledTimes(2);
  });

  it('skips failed images and excludes the prediction for a blocked sound', async () => {
    component.onImageError(await load());
    await component.next();
    expect(logs.entries()).toEqual([]);
    audio.play.and.resolveTo(false);
    await component.onImageLoad(component.current()!);
    smile.update(0, 0);
    await component.next();
    expect(logs.entries()[0]).toEqual(jasmine.objectContaining({
      soundId: null, peakSmile: 0, predictedSmile: null, absoluteError: null
    }));
  });

  it('keeps one exposure across Statistics and ignores measurements and advancement while paused', async () => {
    const content = await load();
    await component.onImageLoad(content);
    smile.update(.6, .6);
    component.paused = true;
    expect(audio.pause).toHaveBeenCalledTimes(1);
    smile.update(1, 1);
    const space = new KeyboardEvent('keydown', { code: 'Space', cancelable: true });
    component.onKeyDown(space);
    expect(space.defaultPrevented).toBeFalse();
    await component.next();
    expect(component.current()).toBe(content);
    expect(logs.entries()).toEqual([]);

    component.paused = false;
    expect(audio.resume).toHaveBeenCalledTimes(1);
    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(TestBed.inject(RunReactionService).peakSmile()).toBe(3);
    smile.update(.8, .8);
    await component.next();
    expect(logs.entries()).toEqual([jasmine.objectContaining({ imageId: 8, soundId: 's', peakSmile: 4 })]);
    expect(TestBed.inject(LogsRepository).insert).toHaveBeenCalledTimes(1);
  });

  it('waits for the return from Statistics if the image loads while paused', async () => {
    const content = await load();
    component.paused = true;
    await component.onImageLoad(content);
    smile.update(1, 1);
    expect(audio.play).not.toHaveBeenCalled();
    expect(TestBed.inject(RunReactionService).awaitingSound()).toBeFalse();

    component.paused = false;
    await audio.play.calls.mostRecent().returnValue;
    expect(audio.play).toHaveBeenCalledOnceWith(content.sound!.url);
    expect(audio.resume).not.toHaveBeenCalled();
    smile.update(.2, .2);
    await component.next();
    expect(logs.entries()).toEqual([jasmine.objectContaining({ soundId: 's', peakSmile: 1 })]);
  });

  it('requests a silent prediction when muted and ignores late load events', async () => {
    const old = await load();
    audio.volume.and.returnValue(0);
    await component.next();
    await component.onImageLoad(old);
    expect(component.imageLoading()).toBeTrue();
    await component.onImageLoad(component.current()!);
    expect(audio.play).not.toHaveBeenCalled();
    fixture.destroy();
    expect(logs.entries().length).toBe(1);
    expect(logs.entries()[0].soundId).toBeNull();
    expect(logs.entries()[0].predictedSmile).toBe(2.5);
  });
});
