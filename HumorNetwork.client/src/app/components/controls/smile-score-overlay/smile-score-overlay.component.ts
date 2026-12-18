import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { SmileScorePipe } from '../../../pipes/smile-score.pipe';

@Component({
  selector: 'app-smile-score-overlay',
  templateUrl: './smile-score-overlay.component.html',
  styleUrl: './smile-score-overlay.component.scss',
  imports: [DecimalPipe, SmileScorePipe]
})
export class SmileScoreOverlayComponent {
  readonly visible = input(true);
  readonly active = input(false);
  readonly loading = input(false);
  readonly error = input('');
  readonly smileLeft = input<number | null>(null);
  readonly smileRight = input<number | null>(null);
}
