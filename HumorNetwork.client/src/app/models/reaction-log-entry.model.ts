export interface ReactionLogEntry {
  readonly id: string;
  readonly imageId: number | string;
  readonly imageUrl: string;
  readonly vendorUrl: string | null;
  readonly soundId: number | string | null;
  readonly soundName: string | null;
  readonly soundUrl: string | null;
  readonly startedAt: string;
  readonly endedAt: string;
  readonly peakSmile: number | null;
}
