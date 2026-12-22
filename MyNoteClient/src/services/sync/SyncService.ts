/**
 * SyncService — will orchestrate offline sync (Phase 7): watches for
 * connectivity, drains QueueManager, pushes local changes to the API,
 * pulls remote changes, and hands anything with competing edits to
 * ConflictResolver. This is the piece that lets NoteRepository's future
 * SQLite implementation stay "dumb" (just local reads/writes) while all
 * sync orchestration lives here instead.
 *
 * Not implemented yet — reserved for Phase 7, once SqliteNoteRepository
 * exists to sync from.
 */
export abstract class SyncService {
  abstract syncNow(): Promise<void>;
  /** Called when connectivity changes, e.g. from a NetInfo listener. */
  abstract onConnectivityChange(isOnline: boolean): void;
}
