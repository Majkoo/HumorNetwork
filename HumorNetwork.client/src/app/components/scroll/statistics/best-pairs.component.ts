import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { StatisticsPair } from '../../../models/content.model';
import { MAX_SMILE } from '../../../services/ml/ml-config';
import { RunReactionService } from '../run-reaction.service';
import { CopyPairLinkComponent, pairRoute } from './copy-pair-link.component';
import { soundLabel } from './preferences';

@Component({
  selector: 'app-best-pairs',
  imports: [DecimalPipe, RouterLink, TranslateModule, CopyPairLinkComponent],
  templateUrl: './best-pairs.component.html',
  styleUrl: './best-pairs.component.scss'
})
export class BestPairsComponent {
  readonly pairs = input.required<readonly StatisticsPair[]>();
  private readonly reactions = inject(RunReactionService);
  protected readonly maxSmile = MAX_SMILE;
  protected readonly expanded = linkedSignal({ source: this.pairs, computation: () => false });
  protected readonly selected = linkedSignal({ source: this.pairs, computation: (): number | null => null });
  protected readonly pairRoute = pairRoute;
  protected readonly visible = computed(() => {
    // The paused exposure has not been committed to the log yet.
    const active = this.reactions.suggestion();
    const pairs = this.expanded() ? this.pairs() : this.pairs().slice(0, 3);
    return pairs.map(pair => ({
      image: pair.image,
      sound: pair.sound,
      label: soundLabel(pair.sound.id, pair.sound.name),
      score: 'average' in pair ? pair.average : pair.predictedSmile,
      count: 'count' in pair ? pair.count : null,
      isNew: 'seen' in pair && !pair.seen && !(active?.imageId === pair.image.id && active.soundId === pair.sound.id)
    }));
  });
}
