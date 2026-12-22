/**
 * ConflictResolver — will apply the project's chosen policy
 * (last-write-wins, based on `updated_at`) when a note was edited both
 * locally and remotely since the last sync. Isolated from SyncService
 * so the policy can change later (e.g. field-level merge) without
 * touching sync orchestration.
 *
 * Not implemented yet — reserved for Phase 7.
 */
export class ConflictResolver {
  /**
   * @param {object} localNote
   * @param {object} remoteNote
   * @returns {object} the note that should win
   */
  resolve(localNote, remoteNote) {
    throw new Error('ConflictResolver.resolve() not implemented');
  }
}
