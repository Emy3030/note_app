const noteRepository = require('../repositories/noteRepository');

// Deliberately thin in Phase 2 — same responsibilities the old
// noteController had, just named and located to match the target
// controller → service → repository architecture. Soft-delete (Trash)
// and conflict resolution logic (Phase 7) will live here once the
// underlying columns exist (see docs/DATA_MODEL.md).

async function listNotes() {
  return noteRepository.findAll();
}

async function createNote(payload) {
  return noteRepository.create(payload);
}

async function updateNote(id, payload) {
  return noteRepository.update(id, payload);
}

async function deleteNote(id) {
  return noteRepository.remove(id);
}

module.exports = { listNotes, createNote, updateNote, deleteNote };
