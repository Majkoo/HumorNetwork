import { inject, Injectable, signal } from '@angular/core';
import { ReactionLogEntry } from '../models/reaction-log-entry.model';
import { LogsRepository } from '../repositories/logs.repository';

@Injectable()
export class LogsService {
  private readonly repository = inject(LogsRepository);
  private readonly state = signal<ReactionLogEntry[]>([]);
  private readonly pendingWrites = new Set<Promise<void>>();
  readonly entries = this.state.asReadonly();
  readonly ready = this.load();

  private async load(): Promise<void> {
    try {
      // Older reactions refer to the former standalone media server. Keep stored records intact.
      const oldHost = 'http://localhost:5055/';
      const stored = (await this.repository.read()).map(entry => {
        if (!entry.imageUrl?.startsWith(oldHost) && !entry.soundUrl?.startsWith(oldHost)) return entry;
        return {
          ...entry,
          imageUrl: entry.imageUrl?.replace(oldHost, 'content/'),
          soundUrl: entry.soundUrl?.replace(oldHost, 'content/') ?? null
        };
      });
      this.state.update(current => {
        if (!current.length) return stored;
        const ids = new Set(current.map(entry => entry.id));
        return [...current, ...stored.filter(entry => !ids.has(entry.id))];
      });
    } catch (error) {
      console.warn('Could not load reaction logs', error);
    }
  }

  async add(entry: ReactionLogEntry): Promise<void> {
    this.state.update(entries => [entry, ...entries]);
    const write = this.repository.insert(entry);
    this.pendingWrites.add(write);
    try {
      await write;
    } catch (error) {
      console.warn('Could not save reaction log', error);
    } finally {
      this.pendingWrites.delete(write);
    }
  }

  async resetLearningData(): Promise<void> {
    await this.ready;
    await Promise.allSettled(this.pendingWrites);
    await this.repository.resetLearningData();
    this.state.set([]);
  }
}
