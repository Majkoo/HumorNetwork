import { TestBed } from '@angular/core/testing';
import { ReactionLogEntry } from '../models/reaction-log-entry.model';
import { LOCAL_DATABASE, LocalDatabase } from '../repositories/local-database';
import { LogsRepository } from '../repositories/logs.repository';
import { LogsService } from './logs.service';

describe('LogsService', () => {
  const older: ReactionLogEntry = {
    id: 'a', imageId: 1, imageUrl: 'image.jpg', vendorUrl: null,
    soundId: null, soundName: null, soundUrl: null, peakSmile: null,
    startedAt: '2026-12-19T10:00:00Z', endedAt: '2026-12-19T10:00:01Z'
  };
  const newer = { ...older, id: 'z', endedAt: '2026-12-19T10:00:02Z', peakSmile: 0 };


  let db: LocalDatabase;
  let repository: LogsRepository;

  beforeEach(() => {
    db = new LocalDatabase('humorNetwork-test');
    TestBed.configureTestingModule({ providers: [LogsService, { provide: LOCAL_DATABASE, useValue: db }] });
    repository = TestBed.inject(LogsRepository);
  });

  afterEach(() => db.delete());

  it('rolls back history deletion when the model cannot be deleted', async () => {
    const logs = TestBed.inject(LogsService);
    await logs.ready;
    await logs.add(newer);
    spyOn(db.models, 'delete').and.callFake(() => { throw new Error('Storage unavailable'); });
    await expectAsync(logs.resetLearningData()).toBeRejected();
    expect(logs.entries()).toEqual([newer]);
    expect(await db.logs.toArray()).toEqual([newer]);
  });

  it('retains reactions added during startup and reads newest first after reopening', async () => {
    await repository.insert(older);
    const logs = TestBed.inject(LogsService);
    await Promise.all([logs.ready, logs.add(newer)]);
    expect(logs.entries()).toEqual([newer, older]);

    db.close();
    await db.open();
    expect(await repository.read()).toEqual([newer, older]);
  });

  it('resolves old media links from Angular without rewriting reaction history', async () => {
    const saved = { ...older, imageUrl: 'http://localhost:5055/images/1.jpg',
      soundId: 2, soundUrl: 'http://localhost:5055/sounds/2.mp3' };
    await repository.insert(saved);
    const logs = TestBed.inject(LogsService);
    await logs.ready;
    expect(logs.entries()).toEqual([{ ...saved, imageUrl: 'content/images/1.jpg', soundUrl: 'content/sounds/2.mp3' }]);
    expect(await repository.read()).toEqual([saved]);
  });

  it('reads logs created with the original IndexedDB schema', async () => {
    await new Promise<void>((resolve, reject) => {
      const request = indexedDB.open(db.name, 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore('logs', { keyPath: 'id' }).add(older);
      };
      request.onsuccess = () => {
        request.result.close();
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
    expect(await repository.read()).toEqual([older]);
  });

  it('rejects duplicate ids without replacing the original reaction', async () => {
    await repository.insert(older);
    await expectAsync(repository.insert({ ...newer, id: older.id })).toBeRejected();
    expect(await repository.read()).toEqual([older]);
  });
});
