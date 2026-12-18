import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'smileScore',
  standalone: true
})
export class SmileScorePipe implements PipeTransform {
  transform(left: number | null, right: number | null): number | null {
    if (left === null || right === null || !Number.isFinite(left) || !Number.isFinite(right)) {
      return null;
    }

    const score = ((left + right) / 2) * 5;
    return Math.round(Math.max(0, Math.min(5, score)) * 100) / 100;
  }
}
