import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef,
  inject, input, linkedSignal, signal
} from '@angular/core';
import { FFlowModule } from '@foblex/flow';
import { ContentSuggestion } from '../../../../models/content.model';
import { MAX_SMILE } from '../../../../services/ml/ml-config';
import { Feature, networkContributions } from './network-contributions';

const signed = new Intl.NumberFormat('en-US', {
  signDisplay: 'exceptZero', minimumFractionDigits: 2, maximumFractionDigits: 3
});

@Component({
  selector: 'app-reaction-network',
  imports: [FFlowModule],
  host: { class: 'd-block w-100 m-auto' },
  templateUrl: './reaction-network.component.html',
  styleUrl: './reaction-network.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReactionNetworkComponent {
  readonly suggestion = input.required<ContentSuggestion | null>();
  protected readonly help = signal(false);
  protected readonly selected = linkedSignal<ContentSuggestion | null, Feature | null>({
    source: this.suggestion, computation: () => null
  });
  protected readonly groups = computed(() => networkContributions(this.suggestion()?.network));
  protected readonly maxSmile = MAX_SMILE;
  protected readonly score = computed(() => this.suggestion()?.predictedSmile.toFixed(1) ?? '—');
  protected readonly signed = signed.format;
  protected readonly abs = Math.abs;
  private readonly width = signal(0);
  private readonly layout = this.readLayout();
  protected readonly boxWidth = computed(() => Math.max(0,
    (this.width() - this.layout.gap) / 2 - this.layout.padding));
  protected readonly positions = computed(() => ({
    image: { x: this.layout.padding, y: this.layout.top },
    sound: { x: this.layout.padding + this.boxWidth() + this.layout.gap, y: this.layout.top },
    pair: { x: (this.width() - this.boxWidth()) / 2, y: this.layout.top + this.layout.row },
    score: { x: this.layout.padding, y: this.layout.top + 2 * this.layout.row }
  }));

  private readLayout() {
    const theme = getComputedStyle(document.documentElement);
    const px = (name: string) => parseFloat(theme.getPropertyValue('--node-' + name));
    return { gap: px('gap'), padding: px('padding'), top: px('top'), row: px('height') + px('row-gap') };
  }

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      this.width.set(host.clientWidth);
      const resize = new ResizeObserver(() => this.width.set(host.clientWidth));
      resize.observe(host);
      destroy.onDestroy(() => resize.disconnect());
    });
  }

  protected weightDelta(change: number): string {
    // Keep the sign of updates that would round to zero at three decimal places.
    return change !== 0 && Math.abs(change) < .001
      ? (change > 0 ? '+' : '') + change.toExponential(0)
      : this.signed(change);
  }

  protected describe(feature: Feature): string {
    return `Activation ${this.signed(feature.activation)} · Weight ${this.signed(feature.weight)}` +
      (feature.change !== undefined ? ` · Change ${this.weightDelta(feature.change)}` : '');
  }
}
