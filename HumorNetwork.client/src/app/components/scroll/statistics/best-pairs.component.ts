import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RankedContent } from '../../../models/content.model';
import { MAX_SMILE } from '../../../services/ml/ml-config';
import { RunReactionService } from '../run-reaction.service';
import { CopyPairLinkComponent, pairRoute } from './copy-pair-link.component';
import { soundLabel } from './preferences';

@Component({
  selector: 'app-best-pairs',
  imports: [DecimalPipe, RouterLink, CopyPairLinkComponent],
  templateUrl: './best-pairs.component.html',
  styleUrl: './best-pairs.component.scss'
})
export class BestPairsComponent {
  readonly pairs = input.required<readonly RankedContent[]>();
  private readonly reactions = inject(RunReactionService);
  protected readonly maxSmile = MAX_SMILE;
  protected readonly expanded = signal(false);
  protected readonly selected = signal<number | null>(null);
  protected readonly pairRoute = pairRoute;
  protected readonly visible = computed(() => {
    // The paused exposure has not been committed to the log yet.
    const active = this.reactions.suggestion();
    const pairs = this.expanded() ? this.pairs() : this.pairs().slice(0, 3);
    return pairs.map(pair => ({
      ...pair,
      label: soundLabel(pair.sound.id, pair.sound.name),
      isNew: !pair.seen && !(active?.imageId === pair.image.id && active.soundId === pair.sound.id)
    }));
  });
}
