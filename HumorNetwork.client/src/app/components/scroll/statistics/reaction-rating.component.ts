import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { MAX_SMILE } from '../../../services/ml/ml-config';
import { MeasuredRating } from './preferences';

@Component({
  selector: 'app-reaction-rating',
  imports: [DecimalPipe],
  templateUrl: './reaction-rating.component.html',
  styleUrl: './reaction-rating.component.scss'
})
export class ReactionRatingComponent {
  readonly rating = input.required<MeasuredRating>();
  protected readonly maxSmile = MAX_SMILE;
}
