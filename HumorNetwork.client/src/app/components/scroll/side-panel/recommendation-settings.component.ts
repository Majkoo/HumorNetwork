import { Component, computed, inject } from '@angular/core';
import { MAX_SMILE, ML_CONFIG } from '../../../services/ml/ml-config';
import { ScrollSettingsService } from '../../../services/scroll-settings.service';

@Component({
  selector: 'app-recommendation-settings',
  template: `
    <label for="exploration">
      <span>Odkrywanie <strong>{{ percent() }}%</strong></span>
      <span>Znane <strong>{{ 100 - percent() }}%</strong></span>
    </label>
    <input #exploration id="exploration" type="range" min="0" max="100" step="1"
           aria-label="Udział odkrywania" aria-describedby="discovery-hint"
           [attr.aria-valuetext]="percent() + '% odkrywania, ' + (100 - percent()) + '% znanych treści'"
           [value]="percent()" (input)="settings.updateRecommendations({ explorationRate: exploration.valueAsNumber / 100 })" />
    <p id="discovery-hint">Po zebraniu {{ warmup }} próbek. Gdy brakuje znanych treści, zobaczysz nowe.</p>

    <label for="target-smile">
      <span>Docelowy uśmiech</span>
      <strong>{{ targetText() }}</strong>
    </label>
    <input #target id="target-smile" type="range" [min]="all" [max]="maxSmile" step="0.1"
           aria-describedby="target-hint" [attr.aria-valuetext]="targetText()"
           [value]="settings.recommendations().targetSmile ?? all"
           (input)="settings.updateRecommendations({ targetSmile: target.valueAsNumber === all ? null : target.valueAsNumber })" />
    <p id="target-hint">
      @if (settings.recommendations().targetSmile === null) {
        Prognoza uśmiechu nie wpływa na wybór treści.
      } @else {
        Model szuka najbliższej prognozy. Przesuń suwak do końca w lewo, by wybrać „Wszystko”.
      }
    </p>
  `,
  styles: `
    :host { display: block; font-variant-numeric: tabular-nums; }
    label { display: flex; justify-content: space-between; gap: .5rem; }
    strong { color: var(--bs-success); }
    input { display: block; width: 100%; height: 1.75rem; accent-color: var(--bs-success); cursor: pointer; }
    p { color: #b6b2cf; font-size: .82rem; margin: 0; }
    p + label { margin-top: 1rem; }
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
    return score === null ? 'Wszystko' : `${score.toFixed(1).replace('.', ',')} / ${this.maxSmile}`;
  });
}
