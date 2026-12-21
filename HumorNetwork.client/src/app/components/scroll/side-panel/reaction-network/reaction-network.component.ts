import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef,
  inject, input, linkedSignal, signal
} from '@angular/core';
import { FFlowModule } from '@foblex/flow';
import { ContentSuggestion } from '../../../../models/content.model';
import { MAX_SMILE } from '../../../../services/ml/ml-config';
import { Feature, networkContributions } from './network-contributions';

const signed = new Intl.NumberFormat('pl-PL', {
  signDisplay: 'exceptZero', minimumFractionDigits: 2, maximumFractionDigits: 3
});

@Component({
  selector: 'app-reaction-network',
  imports: [FFlowModule],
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
  protected readonly score = computed(() => this.suggestion()?.predictedSmile.toFixed(1).replace('.', ',') ?? '—');
  protected readonly signed = signed.format;
  protected readonly abs = Math.abs;
  private readonly width = signal(300);
  protected readonly boxWidth = computed(() => (this.width() - 24) / 2);
  protected readonly positions = computed(() => ({
    image: { x: 4, y: 5 },
    sound: { x: this.width() - this.boxWidth() - 4, y: 5 },
    pair: { x: (this.width() - this.boxWidth()) / 2, y: 122 }
  }));

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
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
    return `Aktywacja ${this.signed(feature.activation)} · Waga ${this.signed(feature.weight)}` +
      (feature.change !== undefined ? ` · Zmiana ${this.weightDelta(feature.change)}` : '');
  }
}
