import { DecimalPipe } from '@angular/common';
import { Component, computed, ElementRef, inject, input, resource, signal, viewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { ContentId, PairMedia } from '../../../models/content.model';
import { ContentServingService } from '../../../services/content-serving.service';
import { MAX_SMILE } from '../../../services/ml/ml-config';
import { pairRoute } from './copy-pair-link.component';
import { MatrixSelectionComponent } from './matrix-selection.component';
import { MeasuredRating, preferences, soundLabel } from './preferences';

const matrixSize = 9;

function topMedia<T>(ratings: readonly MeasuredRating[], catalog: ReadonlyMap<ContentId, T> | undefined): T[] {
  if (!catalog) return [];
  const ids = new Set<ContentId>();
  for (const { id } of ratings) {
    if (catalog.has(id)) ids.add(id);
    if (ids.size === matrixSize) break;
  }
  // Fill a short history with playable catalog items, leaving untrained scores blank.
  for (const id of catalog.keys()) {
    if (ids.size === matrixSize) break;
    ids.add(id);
  }
  return Array.from(ids, id => catalog.get(id)!);
}

@Component({
  selector: 'app-preference-matrix',
  imports: [DecimalPipe, MatrixSelectionComponent],
  templateUrl: './preference-matrix.component.html',
  styleUrl: './preference-matrix.component.scss'
})
export class PreferenceMatrixComponent {
  readonly ratings = input.required<ReturnType<typeof preferences>>();
  private readonly router = inject(Router);
  private readonly serving = inject(ContentServingService);
  protected readonly media = resource({ loader: () => this.serving.availableMedia() });
  private readonly catalog = computed(() => this.media.hasValue() ? this.media.value() : undefined);
  private readonly images = computed(() => topMedia(this.ratings().images, this.catalog()?.images));
  private readonly sounds = computed(() => topMedia(this.ratings().sounds, this.catalog()?.sounds));
  private readonly pairs = computed(() => this.images().flatMap(image =>
    this.sounds().map(sound => ({ image, sound }))));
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
    const sounds = this.sounds();
    return this.images().map((image, i) => sounds.map((sound, j) => {
      const predictedSmile = this.scores()[i * sounds.length + j] ?? null;
      const strength = predictedSmile === null ? null : (predictedSmile - low) / (high - low);
      return { image, sound, label: soundLabel(sound.id, sound.name), predictedSmile, strength };
    }));
  });
  protected readonly selection = signal({ row: 0, column: 0 });
  protected readonly row = computed(() => this.rows()[this.selection().row]);
  protected readonly selected = computed(() => this.row()?.[this.selection().column]);
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('cellButton');

  protected play(pair: PairMedia): void {
    void this.router.navigate(pairRoute(pair), { info: 'play-pair' });
  }

  // One tab stop for the matrix, with arrow keys to compare adjacent pairs.
  protected move(event: KeyboardEvent): void {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let { row, column } = this.selection();
    switch (event.key) {
      case 'ArrowUp': row--; break;
      case 'ArrowDown': row++; break;
      case 'ArrowLeft': column--; break;
      case 'ArrowRight': column++; break;
      default: return;
    }
    event.preventDefault();
    if (!this.rows()[row]?.[column]) return;
    this.selection.set({ row, column });
    const button = this.buttons()[row * this.sounds().length + column].nativeElement;
    button.focus({ preventScroll: true });
    button.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
}
