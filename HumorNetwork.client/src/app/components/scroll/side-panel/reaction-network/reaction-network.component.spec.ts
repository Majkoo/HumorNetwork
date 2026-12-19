import { TestBed } from '@angular/core/testing';
import { ContentSuggestion, NetworkSnapshot } from '../../../../models/content.model';
import { MAX_SMILE } from '../../../../services/ml/ml-config';
import { networkContributions } from './network-contributions';
import { ReactionNetworkComponent } from './reaction-network.component';

describe('ReactionNetworkComponent', () => {
  const snapshot: NetworkSnapshot = {
    image: [1, 0], sound: [0.5, 1],
    outputWeights: [1, 0, 0, -0.5, 0.5, 0],
    weightChanges: [0.1, 0, 0, 0, 0, 0],
    bias: -0.25
  };
  const score = (z: number) => MAX_SMILE / (1 + Math.exp(-z));

  it('measures each group against the score without its direct term, keeping the bias', () => {
    const [image, sound, product] = networkContributions(snapshot);
    expect(image.impact).toBeCloseTo(score(0.5) - score(-0.5), 6);
    expect(sound.impact).toBeCloseTo(score(0.5) - score(1), 6);
    expect(product.impact).toBeCloseTo(score(0.5) - score(0.25), 6);
    expect(image.strength).toBe(1);
    expect(product.features[0]?.activation).toBe(0.5);
  });

  it('renders five connections and clears highlights and tooltips on return to baseline', async () => {
    const fixture = TestBed.createComponent(ReactionNetworkComponent);
    const panel: HTMLElement = fixture.nativeElement;
    const suggestion: ContentSuggestion = {
      imageId: 1, soundId: 1, strategy: 'exploitation', predictor: 'network',
      predictedSmile: score(0.5), baselineSmile: 2, network: snapshot
    };
    fixture.componentRef.setInput('suggestion', suggestion);
    fixture.detectChanges();
    await new Promise(requestAnimationFrame);
    expect(panel.querySelector('f-flow')!.clientHeight).toBeGreaterThan(0);
    expect(panel.querySelectorAll('f-connection').length).toBe(5);
    expect(panel.querySelectorAll('f-connection.positive').length).toBe(2);
    expect(panel.querySelectorAll('f-connection.negative').length).toBe(1);
    expect(panel.querySelectorAll('.changed').length).toBe(1);
    const button = panel.querySelector<HTMLButtonElement>('.neurons button')!;
    button.focus();
    fixture.detectChanges();
    expect(panel.querySelector('[role=tooltip]')?.textContent).toContain('Zmiana');
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(panel.querySelector('[role=tooltip]')).toBeNull();
    button.click();
    fixture.componentRef.setInput('suggestion', { ...suggestion, predictor: 'baseline', network: undefined });
    fixture.detectChanges();
    expect(panel.querySelector('[role=tooltip], .changed, f-connection.positive, f-connection.negative')).toBeNull();
    expect(panel.querySelector('.neurons button:enabled')).toBeNull();
  });
});
