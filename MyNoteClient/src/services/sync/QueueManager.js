/**
 * QueueManager — will persist a durable queue of pending changes
 * (create/update/delete) made while offline, so SyncService has
 * something to drain once connectivity returns and nothing is lost if
 * the app is killed before syncing. Backed by SQLite, same as note
 * storage itself (Phase 7).
 *
 * Not implemented yet — reserved for Phase 7.
 */
export class QueueManager {
  /** @param {object} change e.g. { type: 'update', noteId, payload } */
  async enqueue(change) {
    throw new Error('QueueManager.enqueue() not implemented');
  }

  /** @returns {Promise<object[]>} pending changes, oldest first */
  async drain() {
    throw new Error('QueueManager.drain() not implemented');
  }
}
