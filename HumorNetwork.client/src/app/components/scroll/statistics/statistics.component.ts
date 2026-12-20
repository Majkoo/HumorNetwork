import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentServingService } from '../../../services/content-serving.service';
import { LogsService } from '../../../services/logs.service';
import { MAX_SMILE, ML_CONFIG } from '../../../services/ml/ml-config';
import { BestPairsComponent } from './best-pairs.component';
import { preferences } from './preferences';

@Component({
  selector: 'app-statistics',
  imports: [DecimalPipe, RouterLink, BestPairsComponent],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss'
})
export class StatisticsComponent {
  private readonly logs = inject(LogsService);
  private readonly serving = inject(ContentServingService);
  protected readonly maxSmile = MAX_SMILE;
  protected readonly warmup = ML_CONFIG.warmup;
  protected readonly summary = computed(() => preferences(this.logs.entries()));
  protected readonly ranking = resource({
    loader: async ({ abortSignal }) => {
      await this.logs.ready;
      const { count, sounds } = this.summary();
      if (abortSignal.aborted || count < this.warmup || !sounds.length) return [];
      return this.serving.bestPairs(abortSignal);
    }
  });
}
