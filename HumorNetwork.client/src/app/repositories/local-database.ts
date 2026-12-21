import { InjectionToken } from '@angular/core';
import Dexie, { type Table } from 'dexie';
import { ReactionLogEntry } from '../models/reaction-log-entry.model';
import { ModelCheckpoint } from '../models/model-checkpoint.model';

export const REACTION_MODEL_KEY = 'reaction';

export class LocalDatabase extends Dexie {
  readonly logs!: Table<ReactionLogEntry, string>;
  readonly models!: Table<ModelCheckpoint, string>;

  constructor(name = 'humorNetwork') {
    super(name);
    this.version(1).stores({ logs: 'id, endedAt' });
    this.version(2).stores({ models: '' });
  }
}

export const LOCAL_DATABASE = new InjectionToken<LocalDatabase>('LocalDatabase', {
  factory: () => new LocalDatabase()
});
