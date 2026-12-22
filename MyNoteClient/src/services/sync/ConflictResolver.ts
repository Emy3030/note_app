import { Note } from '../../types/note';

/**
 * ConflictResolver — will apply the project's chosen policy
 * (last-write-wins, based on `updatedAt`) when a note was edited both
 * locally and remotely since the last sync. Isolated from SyncService
 * so the policy can change later (e.g. field-level merge) without
 * touching sync orchestration.
 *
 * Not implemented yet — reserved for Phase 7.
 */
export abstract class ConflictResolver {
  /** @returns the note that should win */
  abstract resolve(localNote: Note, remoteNote: Note): Note;
}
