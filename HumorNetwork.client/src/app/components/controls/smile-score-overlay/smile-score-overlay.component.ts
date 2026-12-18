import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { calculateSmileScore } from '../../../utils/smile-score';

@Component({
  selector: 'app-smile-score-overlay',
  templateUrl: './smile-score-overlay.component.html',
  styleUrl: './smile-score-overlay.component.scss',
  imports: [DecimalPipe]
})
export class SmileScoreOverlayComponent {
  readonly visible = input(true);
  readonly active = input(false);
  readonly loading = input(false);
  readonly error = input('');
  readonly smileLeft = input<number | null>(null);
  readonly smileRight = input<number | null>(null);
  readonly score = computed(() => calculateSmileScore(this.smileLeft(), this.smileRight()));
  readonly segments = [0, 1, 2, 3, 4];

  segmentFill(segment: number): number {
    return Math.max(0, Math.min(1, (this.score() ?? 0) - segment)) * 100;
  }
}
