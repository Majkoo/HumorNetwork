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
    audio = jasmine.createSpyObj('audio', ['play', 'stop', 'volume']);
    audio.volume.and.returnValue(20);
    audio.play.and.resolveTo(true);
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
