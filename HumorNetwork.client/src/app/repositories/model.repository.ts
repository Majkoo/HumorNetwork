import { inject, Injectable } from '@angular/core';
import { ModelCheckpoint } from '../models/model-checkpoint.model';
import { LOCAL_DATABASE, REACTION_MODEL_KEY } from './local-database';

@Injectable({ providedIn: 'root' })
export class ModelRepository {
  private readonly db = inject(LOCAL_DATABASE);

  async read(): Promise<ModelCheckpoint | undefined> {
    return this.db.models.get(REACTION_MODEL_KEY);
  }

  async save(checkpoint: ModelCheckpoint): Promise<void> {
    await this.db.models.put(checkpoint, REACTION_MODEL_KEY);
  }
}
