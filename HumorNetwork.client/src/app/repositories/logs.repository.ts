import { inject, Injectable } from '@angular/core';
import { ReactionLogEntry } from '../models/reaction-log-entry.model';
import { LOCAL_DATABASE } from './local-database';

@Injectable({ providedIn: 'root' })
export class LogsRepository {
  private readonly db = inject(LOCAL_DATABASE);

  async insert(entry: ReactionLogEntry): Promise<void> {
    await this.db.logs.add(entry);
  }

  read(): Promise<ReactionLogEntry[]> {
    return this.db.logs.orderBy('endedAt').reverse().toArray();
  }
}
