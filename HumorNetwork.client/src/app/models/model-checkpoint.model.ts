import { CatalogIds } from './content.model';

export interface ModelCheckpoint {
  readonly version: number;
  // Order is the embedding row mapping. Comparing only the catalog sizes is unsafe.
  readonly ids: CatalogIds;
  readonly trainedThrough: string;
  readonly weights: Float32Array[];
}
