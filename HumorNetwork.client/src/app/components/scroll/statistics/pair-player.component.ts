import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, ElementRef, inject, resource, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ROUTER_OUTLET_DATA, RouterLink } from '@angular/router';
import { StatisticsPair } from '../../../models/content.model';
import { ContentServingService } from '../../../services/content-serving.service';
import { LogsService } from '../../../services/logs.service';
import { MAX_SMILE } from '../../../services/ml/ml-config';
import { RunReactionService } from '../run-reaction.service';
import { pairRoute } from './copy-pair-link.component';
import { PairPlaybackComponent } from './pair-playback.component';
import { pairHistory, soundLabel } from './preferences';
import { ReactionRatingComponent } from './reaction-rating.component';

@Component({
  selector: 'app-pair-player',
  host: { class: 'stats-viewport position-fixed overflow-y-auto bg-body' },
  imports: [DecimalPipe, RouterLink, PairPlaybackComponent, ReactionRatingComponent],
  templateUrl: './pair-player.component.html',
  styleUrl: './pair-player.component.scss'
})
export class PairPlayerComponent {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });
  private readonly ranking = inject(ROUTER_OUTLET_DATA) as Signal<readonly StatisticsPair[]>;
  private readonly serving = inject(ContentServingService);
  private readonly logs = inject(LogsService);
  private readonly reactions = inject(RunReactionService);
  protected readonly maxSmile = MAX_SMILE;
  protected readonly pairRoute = pairRoute;
  protected readonly soundLabel = soundLabel;

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement;
    effect(() => {
      if (this.pair()) host.scrollTop = 0;
    });
  }

  // Neither catalog playback nor a visitor's Play button depends on a local model.
  protected readonly media = resource({
    params: () => this.params(),
    loader: ({ params }) => this.serving.resolvePair(params.get('imageId')!, params.get('soundId')!)
  });
  protected readonly pair = computed(() => this.media.hasValue() ? this.media.value().pair : undefined);
  protected readonly prediction = resource({
    params: () => this.pair(),
    loader: ({ params, abortSignal }) => this.serving.predictionFor(params, abortSignal)
  });
  protected readonly history = computed(() => {
    const pair = this.pair();
    if (!pair) return null;
    const history = pairHistory(this.logs.entries(), pair);
    const active = this.reactions.suggestion();
    const seen = history.seen || (active?.imageId === pair.image.id && active.soundId === pair.sound.id);
    return { ...history, seen };
  });
  protected readonly next = computed(() => {
    if (!this.media.hasValue()) return null;
    const { pair, next } = this.media.value();
    const ranked = this.ranking();
    if (ranked.length === 1 && 'average' in ranked[0]) return null;
    const index = ranked.findIndex(item => item.image.id === pair.image.id && item.sound.id === pair.sound.id);
    if (ranked.length && (index < 0 || ranked.length > 1)) {
      return ranked[(index + 1) % ranked.length];
    }
    return next && { ...next, predictedSmile: null };
  });
}
