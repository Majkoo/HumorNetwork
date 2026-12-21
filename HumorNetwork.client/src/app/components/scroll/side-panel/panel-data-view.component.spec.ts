import { TestBed } from '@angular/core/testing';
import { ServedContent } from '../../../models/content.model';
import { LogsRepository } from '../../../repositories/logs.repository';
import { LogsService } from '../../../services/logs.service';
import { MlService } from '../../../services/ml.service';
import { SmileStateService } from '../../../services/smile-state.service';
import { RunReactionService } from '../run-reaction.service';
import { PanelDataViewComponent } from './panel-data-view.component';

describe('PanelDataViewComponent', () => {
  it('shows only confirmed predictions and the peak from the current exposure', async () => {
    TestBed.configureTestingModule({
      imports: [PanelDataViewComponent],
      providers: [
        LogsService, MlService, SmileStateService, RunReactionService,
        { provide: LogsRepository, useValue: { read: async () => [], insert: jasmine.createSpy() } }
      ]
    });
    const ml = TestBed.inject(MlService);
    const reactions = TestBed.inject(RunReactionService);
    const smile = TestBed.inject(SmileStateService);
    const content: ServedContent = {
      image: { id: 1, url: 'a.jpg', vendorUrl: null },
      sound: { id: 2, url: 'b.mp3', name: 'b' },
      suggestion: await ml.suggest({ images: [1], sounds: [2] }, true)
    };
    reactions.start(content);
    const fixture = TestBed.createComponent(PanelDataViewComponent);
    const panel: HTMLElement = fixture.nativeElement;
    const scores = () => {
      fixture.detectChanges();
      return Array.from(panel.querySelectorAll('.meter strong'), s => s.textContent);
    };
    expect(scores()).toEqual(['—', '—']);
    await new Promise(requestAnimationFrame);
    expect(panel.querySelector('app-reaction-network')!.clientHeight).toBeGreaterThan(0);
    reactions.soundStarted(content);
    expect(scores()).toEqual(['2.5', '—']);
    expect(panel.querySelector('.summary')?.textContent).toContain('samples collected');
    expect(panel.querySelector('app-reaction-network')?.textContent).toContain('Baseline model');
    smile.update(0, 0);
    expect(scores()).toEqual(['2.5', '0.0']);
    smile.update(0.8, 0.8);
    smile.update(0.1, 0.1);
    expect(scores()).toEqual(['2.5', '4.0']);
    reactions.finish();
    expect(scores()).toEqual(['—', '—']);
    expect(panel.textContent).toContain('1.5 (n = 1)');
    expect(panel.querySelector('.spark')).toBeNull();
    await ml.suggest({ images: [1], sounds: [2] }, true);
    fixture.detectChanges();
    expect(panel.querySelector('.summary')?.textContent).toContain('sample collected');
  });
});
