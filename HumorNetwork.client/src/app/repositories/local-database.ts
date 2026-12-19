import { InjectionToken } from '@angular/core';
import Dexie, { type Table } from 'dexie';
import { ReactionLogEntry } from '../models/reaction-log-entry.model';

export class LocalDatabase extends Dexie {
  readonly logs!: Table<ReactionLogEntry, string>;

  constructor(name = 'humorNetwork') {
    super(name);
    this.version(1).stores({ logs: 'id, endedAt' });
  }
}

export const LOCAL_DATABASE = new InjectionToken<LocalDatabase>('LocalDatabase', {
  factory: () => new LocalDatabase()
});
