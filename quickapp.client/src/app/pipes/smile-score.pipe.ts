import { Pipe, PipeTransform } from '@angular/core';
import { calculateSmileScore } from '../utils/smile-score';

@Pipe({
  name: 'smileScore',
  standalone: true
})
export class SmileScorePipe implements PipeTransform {
  transform(left: number | null, right: number | null): number | null {
    return calculateSmileScore(left, right);
  }
}
