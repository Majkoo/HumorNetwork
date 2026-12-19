import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { LogsService } from '../../../services/logs.service';
import { MlService } from '../../../services/ml.service';
import { MAX_SMILE, ML_CONFIG } from '../../../services/ml/ml-config';
import { RunReactionService } from '../run-reaction.service';
import { networkDiagram } from './network-diagram';

const numberFormat = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const plurals = new Intl.PluralRules('pl-PL');

@Component({
  selector: 'app-panel-data-view',
  imports: [DecimalPipe],
  templateUrl: './panel-data-view.component.html',
  styleUrl: './panel-data-view.component.scss'
})
export class PanelDataViewComponent {
  private readonly logs = inject(LogsService);
  protected readonly reactions = inject(RunReactionService);
  protected readonly training = inject(MlService).training;
  protected readonly help = signal(false);
  protected readonly scale = MAX_SMILE;
  protected readonly warmup = ML_CONFIG.warmup;
  protected readonly interval = ML_CONFIG.updateEvery;
  protected readonly graph = computed(() => networkDiagram(this.reactions.suggestion()?.network));
  protected readonly sampleLabel = computed(() => {
    switch (plurals.select(this.training().samples)) {
      case 'one': return 'zebrana próbka';
      case 'few': return 'zebrane próbki';
      default: return 'zebranych próbek';
    }
  });

  // Compare predictions made before measurement, including baseline predictions.
  protected readonly history = computed(() => {
    const errors: number[] = [];
    for (const { absoluteError } of this.logs.entries()) {
      if (absoluteError != null && Number.isFinite(absoluteError)) errors.push(absoluteError);
      if (errors.length === 20) break;
    }
    if (!errors.length) return null;
    return {
      count: errors.length,
      mae: errors.reduce((sum, error) => sum + error, 0) / errors.length,
      points: errors.reverse().map((error, i) =>
        `${1 + 120 * i / Math.max(1, errors.length - 1)},${37 - 36 * error / MAX_SMILE}`).join(' ')
    };
  });

  protected score(value: number | null): string {
    return value === null ? '—' : numberFormat.format(value);
  }

  protected difference(prediction: number, peak: number): string {
    return this.score(Math.abs(prediction - peak));
  }
}
