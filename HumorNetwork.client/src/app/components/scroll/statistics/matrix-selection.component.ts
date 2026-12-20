import { DecimalPipe } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PairMedia } from '../../../models/content.model';
import { MAX_SMILE } from '../../../services/ml/ml-config';
import { CopyPairLinkComponent, pairRoute } from './copy-pair-link.component';

interface MatrixCell extends PairMedia {
  readonly label: string;
  readonly predictedSmile: number | null;
}

@Component({
  selector: 'app-matrix-selection',
  imports: [DecimalPipe, RouterLink, CopyPairLinkComponent],
  templateUrl: './matrix-selection.component.html',
  styleUrl: './matrix-selection.component.scss'
})
export class MatrixSelectionComponent {
  readonly pair = input.required<MatrixCell>();
  readonly row = input.required<readonly MatrixCell[]>();
  protected readonly maxSmile = MAX_SMILE;
  protected readonly pairRoute = pairRoute;

  private readonly previous = linkedSignal<MatrixCell, MatrixCell | undefined>({
    source: this.pair,
    computation: (_, previous) => previous?.source
  });

  // Prefer the last selection in this row. Otherwise show the largest visible difference.
  protected readonly comparison = computed(() => {
    const current = this.pair();
    const previous = this.previous();
    if (current.predictedSmile === null) return null;
    let result: { label: string; difference: number; higher: boolean } | null = null;
    for (const other of this.row()) {
      if (other.sound.id === current.sound.id || other.predictedSmile === null) continue;
      const delta = Math.round((current.predictedSmile - other.predictedSmile) * 100) / 100;
      const change = { label: other.label, difference: Math.abs(delta), higher: delta > 0 };
      if (other === previous) return change;
      if (!result || change.difference > result.difference) result = change;
    }
    return result;
  });
}
