import { inject, Injectable } from '@angular/core';
import { ModelCheckpoint } from '../models/model-checkpoint.model';
import { LOCAL_DATABASE } from './local-database';

@Injectable({ providedIn: 'root' })
export class ModelRepository {
  private readonly db = inject(LOCAL_DATABASE);

  async read(): Promise<ModelCheckpoint | undefined> {
    return this.db.models.get('reaction');
  }

  async save(checkpoint: ModelCheckpoint): Promise<void> {
    await this.db.models.put(checkpoint, 'reaction');
  }
}
