/**
 * Use-case layer: the only thing NoteContext (UI state) is allowed to
 * call. Kept intentionally thin for now — it exists so that
 * cross-cutting rules that don't belong in the UI *or* the repository
 * (e.g. "what does it mean to delete a note" once soft-delete/undo/trash
 * land, or "run Bible-reference detection before save") have a home
 * that isn't React state and isn't raw data access. If it never grows
 * past pass-through calls, that's fine — the seam is what matters, not
 * the line count.
 *
 * NoteContext depends on this, not on ApiNoteRepository directly, so
 * swapping in SqliteNoteRepository (Phase 7) touches this file (if at
 * all) and never touches NoteContext or any screen.
 */
import { ApiNoteRepository } from '../repositories/ApiNoteRepository';

const noteRepository = new ApiNoteRepository();

export async function listNotes() {
  return noteRepository.list();
}

export async function createNote(note) {
  return noteRepository.create(note);
}

export async function updateNote(note) {
  return noteRepository.update(note);
}

export async function deleteNote(id) {
  return noteRepository.delete(id);
}
