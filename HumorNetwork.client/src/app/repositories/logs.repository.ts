import { inject, Injectable } from '@angular/core';
import { ReactionLogEntry } from '../models/reaction-log-entry.model';
import { LOCAL_DATABASE, REACTION_MODEL_KEY } from './local-database';

@Injectable({ providedIn: 'root' })
export class LogsRepository {
  private readonly db = inject(LOCAL_DATABASE);

  async insert(entry: ReactionLogEntry): Promise<void> {
    await this.db.logs.add(entry);
  }

  read(): Promise<ReactionLogEntry[]> {
    return this.db.logs.orderBy('endedAt').reverse().toArray();
  }

  // Deleting just the checkpoint would let the next fit rebuild it from the logs.
  resetLearningData(): Promise<void> {
    return this.db.transaction('rw', this.db.logs, this.db.models, async () => {
      await this.db.logs.clear();
      await this.db.models.delete(REACTION_MODEL_KEY);
    });
  }
}
