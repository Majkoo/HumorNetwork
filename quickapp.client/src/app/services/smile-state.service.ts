import { computed, Injectable, signal } from '@angular/core';
import { calculateSmileScore } from '../utils/smile-score';

@Injectable()
export class SmileStateService {
  private readonly rawScores = signal<{ left: number; right: number } | null>(null);

  /** Current score in the range 0–5, or null when no face is detected. */
  readonly smile = computed(() => {
    const scores = this.rawScores();
    return scores ? calculateSmileScore(scores.left, scores.right) : null;
  });

  update(left: number | null, right: number | null): void {
    this.rawScores.set(left === null || right === null ? null : { left, right });
  }

  clear(): void {
    this.rawScores.set(null);
  }
}
