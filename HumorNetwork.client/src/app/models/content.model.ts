export type ContentId = string | number;

export interface RecommendationSettings {
  readonly explorationRate: number;
  readonly targetSmile: number | null;
}

export interface ServedImage {
  readonly id: ContentId;
  readonly url: string;
  readonly vendorUrl: string | null;
}

export interface ServedSound {
  readonly id: ContentId;
  readonly url: string;
  readonly name: string;
}

export interface CatalogIds {
  readonly images: readonly ContentId[];
  readonly sounds: readonly ContentId[];
}

export interface ContentCatalog {
  readonly images: ReadonlyMap<ContentId, ServedImage>;
  readonly sounds: ReadonlyMap<ContentId, ServedSound>;
}

export interface ContentPair {
  readonly imageId: ContentId;
  readonly soundId: ContentId | null;
}

export interface RankedPair extends ContentPair {
  readonly soundId: ContentId;
  readonly predictedSmile: number;
  readonly seen: boolean;
}

export interface PairMedia {
  readonly image: ServedImage;
  readonly sound: ServedSound;
}

export interface RankedContent extends PairMedia {
  readonly predictedSmile: number;
  readonly seen: boolean;
}

// Historical rankings use the saved thumbnail and name. Playback resolves the IDs in the current catalog.
export interface HistoricalMatch {
  readonly image: Pick<ServedImage, 'id' | 'url'>;
  readonly sound: { readonly id: ContentId; readonly name: string | null };
  readonly count: number;
  readonly average: number;
}

export type StatisticsPair = RankedContent | HistoricalMatch;

// Only the two rows used in this prediction. Never persisted with reaction logs.
export interface NetworkSnapshot {
  readonly image: number[];
  readonly sound: number[];
  readonly outputWeights: number[];
  // Signed differences for the output weights, only on the step that ran fit().
  readonly weightChanges?: readonly number[];
  readonly bias: number;
}

export interface ContentSuggestion extends ContentPair {
  readonly network?: NetworkSnapshot;
  readonly strategy: 'discovery' | 'exploration' | 'exploitation';
  readonly predictor: 'baseline' | 'network';
  readonly baselineSmile: number;
  readonly predictedSmile: number;
}

export interface ServedContent {
  readonly image: ServedImage;
  readonly sound: ServedSound | null;
  readonly suggestion: ContentSuggestion;
}
