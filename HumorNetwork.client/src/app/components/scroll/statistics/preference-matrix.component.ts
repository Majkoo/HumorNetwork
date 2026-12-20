import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal, resource, signal } from '@angular/core';
import { ContentId } from '../../../models/content.model';
import { ContentServingService } from '../../../services/content-serving.service';
import { MAX_SMILE } from '../../../services/ml/ml-config';
import { MatrixSelectionComponent } from './matrix-selection.component';
import { MeasuredRating, preferences, soundLabel } from './preferences';

const pageSize = 3;

function axis<T>(label: string, ratings: () => MeasuredRating[], catalog: () => ReadonlyMap<ContentId, T> | undefined) {
  const items = computed(() => {
    const media = catalog();
    if (!media) return [];
    const ids = new Set(ratings().map(item => item.id).filter(id => media.has(id)));
    // A short history can still show playable examples with no prediction.
    for (const id of media.keys()) {
      if (ids.size >= pageSize) break;
      ids.add(id);
    }
    return Array.from(ids, id => media.get(id)!);
  });
  const page = signal(0);
  const pages = computed(() => Math.ceil(items().length / pageSize));
  const visible = computed(() => {
    // Keep three choices on the last page when possible.
    const start = Math.max(0, Math.min(page() * pageSize, items().length - pageSize));
    return items().slice(start, start + pageSize);
  });
  const selected = linkedSignal({ source: visible, computation: () => 0 });
  return { label, page, pages, visible, selected };
}

@Component({
  selector: 'app-preference-matrix',
  imports: [DecimalPipe, MatrixSelectionComponent],
  templateUrl: './preference-matrix.component.html',
  styleUrl: './preference-matrix.component.scss'
})
export class PreferenceMatrixComponent {
  readonly ratings = input.required<ReturnType<typeof preferences>>();
  private readonly serving = inject(ContentServingService);
  protected readonly media = resource({ loader: () => this.serving.availableMedia() });
  private readonly catalog = computed(() => this.media.hasValue() ? this.media.value() : undefined);
  protected readonly images = axis('Images', () => this.ratings().images, () => this.catalog()?.images);
  protected readonly sounds = axis('Sounds', () => this.ratings().sounds, () => this.catalog()?.sounds);
  protected readonly axes = [this.images, this.sounds];

  private readonly pairs = computed(() => this.images.visible().flatMap(image =>
    this.sounds.visible().map(sound => ({ image, sound }))));
  protected readonly predictions = resource({
    params: () => this.pairs().length ? this.pairs() : undefined,
    loader: ({ params, abortSignal }) => this.serving.predictionsFor(params, abortSignal)
  });

  // Use the displayed precision for both the legend and the difference in the sidebar.
  protected readonly scores = computed(() => this.predictions.hasValue()
    ? this.predictions.value().map(score => score === null ? null : Math.round(score * 100) / 100)
    : []);
  protected readonly hasScores = computed(() => this.scores().some(score => score !== null));
  protected readonly scale = computed(() => {
    const values = this.scores().filter(score => score !== null);
    const low = Math.min(...values);
    const high = Math.max(...values);
    return low < high ? { low, high } : { low: 0, high: MAX_SMILE };
  });
  protected readonly rows = computed(() => {
    const { low, high } = this.scale();
    const sounds = this.sounds.visible();
    return this.images.visible().map((image, i) => sounds.map((sound, j) => {
      const predictedSmile = this.scores()[i * sounds.length + j] ?? null;
      const strength = predictedSmile === null ? null : (predictedSmile - low) / (high - low);
      return { image, sound, label: soundLabel(sound.id, sound.name), predictedSmile, strength };
    }));
  });
  protected readonly row = computed(() => this.rows()[this.images.selected()]);
  protected readonly selected = computed(() => this.row()?.[this.sounds.selected()]);

  protected select(i: number, j: number): void {
    this.images.selected.set(i);
    this.sounds.selected.set(j);
  }
}
