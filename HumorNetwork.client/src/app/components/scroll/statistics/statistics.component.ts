import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { LogsService } from '../../../services/logs.service';
import { MAX_SMILE } from '../../../services/ml/ml-config';

@Component({
  selector: 'app-statistics',
  imports: [DecimalPipe],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss'
})
export class StatisticsComponent {
  private readonly logs = inject(LogsService);
  protected readonly maxSmile = MAX_SMILE;
  protected readonly summary = computed(() => {
    let count = 0;
    let total = 0;
    for (const { peakSmile } of this.logs.entries()) {
      if (peakSmile == null || !Number.isFinite(peakSmile)) continue;
      count++;
      total += peakSmile;
    }
    return { count, average: count ? total / count : null };
  });
}
