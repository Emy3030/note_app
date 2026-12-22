/**
 * QueueManager — will persist a durable queue of pending changes
 * (create/update/delete) made while offline, so SyncService has
 * something to drain once connectivity returns and nothing is lost if
 * the app is killed before syncing. Backed by SQLite, same as note
 * storage itself (Phase 7).
 *
 * Not implemented yet — reserved for Phase 7.
 */
export interface QueuedChange {
  type: 'create' | 'update' | 'delete';
  noteId: string;
  payload?: unknown;
}

export abstract class QueueManager {
  abstract enqueue(change: QueuedChange): Promise<void>;
  /** @returns pending changes, oldest first */
  abstract drain(): Promise<QueuedChange[]>;
}
