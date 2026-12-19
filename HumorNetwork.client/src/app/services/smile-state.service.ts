import { computed, Injectable, signal } from '@angular/core';
import { Subject } from 'rxjs';
import { calculateSmileScore } from '../utils/smile-score';

@Injectable()
export class SmileStateService {
  private readonly frames = new Subject<number>();
  // Emit every fresh measurement, including identical scores in successive frames.
  readonly measurements = this.frames.asObservable();
  private readonly rawScores = signal<{ left: number; right: number } | null>(null);

  /** Current score in the range 0–5, or null when no face is detected. */
  readonly smile = computed(() => {
    const scores = this.rawScores();
    return scores ? calculateSmileScore(scores.left, scores.right) : null;
  });

  update(left: number | null, right: number | null): void {
    this.rawScores.set(left === null || right === null ? null : { left, right });
    const score = this.smile();
    if (score !== null) this.frames.next(score);
  }

  clear(): void {
    this.rawScores.set(null);
  }
}
