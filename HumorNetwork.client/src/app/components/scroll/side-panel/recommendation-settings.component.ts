import { Component, computed, inject } from '@angular/core';
import { MAX_SMILE, ML_CONFIG } from '../../../services/ml/ml-config';
import { ScrollSettingsService } from '../../../services/scroll-settings.service';

@Component({
  selector: 'app-recommendation-settings',
  template: `
    <label class="d-flex justify-content-between gap-2" for="exploration">
      <span>Discovery <strong>{{ percent() }}%</strong></span>
      <span>Familiar <strong>{{ 100 - percent() }}%</strong></span>
    </label>
    <input class="d-block w-100" #exploration id="exploration" type="range" min="0" max="100" step="1"
           aria-label="Discovery rate" aria-describedby="discovery-hint"
           [attr.aria-valuetext]="percent() + '% discovery, ' + (100 - percent()) + '% familiar content'"
           [value]="percent()" (input)="settings.updateRecommendations({ explorationRate: exploration.valueAsNumber / 100 })" />
    <p class="m-0" id="discovery-hint">Applies after {{ warmup }} measured reactions. If familiar content runs out, you’ll see new images.</p>

    <label class="d-flex justify-content-between gap-2" for="target-smile">
      <span>Target smile</span>
      <strong>{{ targetText() }}</strong>
    </label>
    <input class="d-block w-100" #target id="target-smile" type="range" [min]="all" [max]="maxSmile" step="0.1"
           aria-describedby="target-hint" [attr.aria-valuetext]="targetText()"
           [value]="settings.recommendations().targetSmile ?? all"
           (input)="settings.updateRecommendations({ targetSmile: target.valueAsNumber === all ? null : target.valueAsNumber })" />
    <p class="m-0" id="target-hint">
      @if (settings.recommendations().targetSmile === null) {
        All predicted scores are eligible.
      } @else {
        The model looks for the closest predicted score. Slide all the way left to select All.
      }
    </p>
  `,
  styles: `
    :host { display: block; font-variant-numeric: tabular-nums; }
    strong { color: var(--bs-success); }
    p { color: var(--panel-muted); font-size: var(--type-caption); }
    p + label { margin-top: var(--space-3); }
  `
})
export class RecommendationSettingsComponent {
  protected readonly settings = inject(ScrollSettingsService);
  protected readonly warmup = ML_CONFIG.warmup;
  protected readonly maxSmile = MAX_SMILE;
  protected readonly all = -0.1;
  protected readonly percent = computed(() => Math.round(this.settings.recommendations().explorationRate * 100));
  protected readonly targetText = computed(() => {
    const score = this.settings.recommendations().targetSmile;
    return score === null ? 'All' : `${score.toFixed(1)} / ${this.maxSmile}`;
  });
}
