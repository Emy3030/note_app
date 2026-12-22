import { Note, NoteInput } from '../types/note';

/**
 * NoteRepository — the contract the rest of the app depends on.
 *
 * The UI (via usecases) and the offline sync engine (Phase 7) only ever
 * talk to this shape. Today there is exactly one implementation
 * (ApiNoteRepository, talking directly to the server). Phase 7 adds
 * SqliteNoteRepository as the primary read/write path, with the API
 * implementation demoted to "what the sync engine pushes/pulls to."
 * Nothing above this layer needs to change when that happens.
 */
export abstract class NoteRepository {
  abstract list(): Promise<Note[]>;
  abstract create(note: NoteInput): Promise<Note>;
  abstract update(note: NoteInput): Promise<Note>;
  abstract delete(id: string): Promise<void>;
}
