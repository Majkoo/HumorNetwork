import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PairMedia } from '../../../models/content.model';
import { ContentServingService } from '../../../services/content-serving.service';
import { PreferenceMatrixComponent } from './preference-matrix.component';

describe('Preference matrix', () => {
  it('scores the top nine available items on each axis in one batch and navigates to the last pair', async () => {
    const ids = Array.from({ length: 12 }, (_, i) => i);
    const url = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
    const images = new Map(ids.map(id => [id, { id, url, vendorUrl: null }]));
    const sounds = new Map(ids.map(id => [id, { id, url: id + '.mp3', name: 'Sound ' + id }]));
    const predictionsFor = jasmine.createSpy().and.callFake(async (pairs: PairMedia[]) =>
      pairs.map((_, i) => i / 20));
    TestBed.configureTestingModule({
      imports: [PreferenceMatrixComponent],
      providers: [
        provideRouter([]),
        { provide: ContentServingService, useValue: { availableMedia: async () => ({ images, sounds }), predictionsFor } }
      ]
    });
    const fixture = TestBed.createComponent(PreferenceMatrixComponent);
    const page: HTMLElement = fixture.nativeElement;
    // The highest-rated image has left the catalog. Only two sounds have a history.
    fixture.componentRef.setInput('ratings', {
      images: [99, ...ids.reverse()].map(id => ({ id })),
      sounds: [{ id: 11 }, { id: 1 }]
    });
    fixture.autoDetectChanges();
    await fixture.whenStable();

    const buttons = page.querySelectorAll<HTMLButtonElement>('td button');
    expect(page.querySelectorAll('tbody tr').length).toBe(9);
    expect(page.querySelectorAll('thead .sound').length).toBe(9);
    expect(buttons.length).toBe(81);
    expect(page.querySelectorAll('button[tabindex="0"]').length).toBe(1);
    expect(page.querySelector('tbody th')!.textContent).toContain('#11');
    expect(page.querySelector('thead .sound')!.textContent).toContain('Sound 11');
    expect(buttons[80].textContent).toContain('4.00');

    buttons[79].click();
    await fixture.whenStable();
    buttons[79].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await fixture.whenStable();
    expect(document.activeElement).toBe(buttons[80]);
    expect(buttons[80].getAttribute('aria-pressed')).toBe('true');
    expect(page.querySelector<HTMLAnchorElement>('app-matrix-selection a')!.pathname).toBe('/pair/3/7');
    expect(predictionsFor).toHaveBeenCalledTimes(1);
    expect(predictionsFor.calls.first().args[0].length).toBe(81);
  });
});
