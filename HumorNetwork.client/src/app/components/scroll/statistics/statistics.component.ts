import { DecimalPipe } from '@angular/common';
import { afterNextRender, Component, computed, ElementRef, inject, Injector, resource, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ContentServingService } from '../../../services/content-serving.service';
import { LogsService } from '../../../services/logs.service';
import { MAX_SMILE, ML_CONFIG } from '../../../services/ml/ml-config';
import { ScrollPanelService } from '../../../services/scroll-panel.service';
import { BestPairsComponent } from './best-pairs.component';
import { PreferenceMatrixComponent } from './preference-matrix.component';
import { historicalMatches, preferences } from './preferences';
import { ReactionRatingComponent } from './reaction-rating.component';

@Component({
  selector: 'app-statistics',
  imports: [
    DecimalPipe, RouterLink, RouterOutlet, TranslateModule,
    BestPairsComponent, PreferenceMatrixComponent, ReactionRatingComponent
  ],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss'
})
export class StatisticsComponent {
  private readonly logs = inject(LogsService);
  private readonly serving = inject(ContentServingService);
  private readonly injector = inject(Injector);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  protected readonly panel = inject(ScrollPanelService);
  protected readonly maxSmile = MAX_SMILE;
  protected readonly warmup = ML_CONFIG.warmup;
  protected readonly view = signal<'predictions' | 'history' | 'matrix'>('predictions');
  protected readonly summary = computed(() => preferences(this.logs.entries()));
  private readonly history = computed(() => historicalMatches(this.logs.entries()));
  protected readonly ranking = resource({
    loader: async ({ abortSignal }) => {
      await this.logs.ready;
      const { count, sounds } = this.summary();
      if (abortSignal.aborted || count < this.warmup || !sounds.length) return [];
      return this.serving.bestPairs(abortSignal);
    }
  });
  protected readonly pairs = computed(() => {
    if (this.view() === 'history') return this.history();
    return this.ranking.hasValue() ? this.ranking.value() : [];
  });

  protected restoreSelection(): void {
    afterNextRender(() => {
      const selected = this.view() === 'matrix' ? 'td button[aria-pressed="true"]' : 'a[aria-current="true"]';
      this.host.querySelector<HTMLElement>(selected)?.focus({ preventScroll: true });
    }, { injector: this.injector });
  }
}
