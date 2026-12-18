import { Injectable, signal } from '@angular/core';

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

const storageKey = 'humorNetwork.reactionLogs';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isLogEntry(value: unknown): value is ReactionLogEntry {
  if (!isRecord(value)) return false;
  return typeof value['id'] === 'string' &&
    (typeof value['imageId'] === 'string' || typeof value['imageId'] === 'number') &&
    typeof value['imageUrl'] === 'string' &&
    (value['vendorUrl'] === null || typeof value['vendorUrl'] === 'string') &&
    (value['soundId'] === null || typeof value['soundId'] === 'string' || typeof value['soundId'] === 'number') &&
    (value['soundName'] === null || typeof value['soundName'] === 'string') &&
    (value['soundUrl'] === null || typeof value['soundUrl'] === 'string') &&
    typeof value['startedAt'] === 'string' && typeof value['endedAt'] === 'string' &&
    (value['peakSmile'] === null ||
      (typeof value['peakSmile'] === 'number' && Number.isFinite(value['peakSmile'])));
}

function loadLogs(): ReactionLogEntry[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const saved: unknown = JSON.parse(raw);
    return Array.isArray(saved) ? saved.filter(isLogEntry) : [];
  } catch {
    return [];
  }
}

@Injectable()
export class LogsService {
  private readonly state = signal<ReactionLogEntry[]>(loadLogs());
  readonly entries = this.state.asReadonly();

  add(entry: ReactionLogEntry): void {
    this.state.update(entries => [entry, ...entries]);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, JSON.stringify(this.state()));
      }
    } catch {
      // The current session still shows logs if browser storage is unavailable or full.
    }
  }
}
