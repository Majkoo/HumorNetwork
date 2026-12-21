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

  it('shows signed weight changes on their dots only for the current training update', () => {
    const fixture = TestBed.createComponent(ReactionNetworkComponent);
    const panel: HTMLElement = fixture.nativeElement;
    const render = (weightChanges?: number[]) => {
      fixture.componentRef.setInput('suggestion', {
        imageId: 1, soundId: 1, strategy: 'exploitation', predictor: 'network',
        predictedSmile: score(0.5), baselineSmile: 2, network: { ...snapshot, weightChanges }
      } satisfies ContentSuggestion);
      fixture.detectChanges();
      return Array.from(panel.querySelectorAll('.delta'));
    };

    const first = render([.01, 0, 0, -.024, .00002, 0]);
    expect(first.map(el => el.textContent?.trim())).toEqual(['+0.01', '-0.024', '+2e-5']);
    const buttons = panel.querySelectorAll('.neurons button');
    expect(buttons[0].querySelector('.delta')).toBe(first[0]);
    expect(buttons[3].querySelector('.delta')).toBe(first[1]);
    expect(buttons[4].getAttribute('aria-label')).toBe('Interaction 1 · Activation +0.50 · Weight +0.50 · Change +2e-5');
    expect(first.every(el => el.getAttribute('aria-hidden') === 'true')).toBeTrue();

    const next = render([.01, 0, 0, 0, 0, 0]);
    expect(next.length).toBe(1);
    expect(next[0]).not.toBe(first[0]);
    expect(render()).toEqual([]);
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
    expect(panel.querySelector('[role=tooltip]')?.textContent).toContain('Change');
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(panel.querySelector('[role=tooltip]')).toBeNull();
    button.click();
    fixture.componentRef.setInput('suggestion', { ...suggestion, predictor: 'baseline', network: undefined });
    fixture.detectChanges();
    expect(panel.querySelector('[role=tooltip], .changed, .delta, f-connection.positive, f-connection.negative')).toBeNull();
    expect(panel.querySelector('.neurons button:enabled')).toBeNull();
  });
});
