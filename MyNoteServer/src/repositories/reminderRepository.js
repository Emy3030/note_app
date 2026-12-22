/**
 * Placeholder repository for the `reminders` entity.
 *
 * The architecture (dedicated Reminder entity, separate from `notes`,
 * with recurrence/scheduling fields) is settled — see
 * docs/DATA_MODEL.md for the intended shape. The `reminders` table
 * itself is NOT created yet; that happens in Phase 5 alongside the
 * Prisma migration, so this file intentionally does not run SQL
 * against a table that doesn't exist.
 *
 * Method signatures are fixed now so noteReminderService/controller
 * and the client-side SyncService (Phase 7) can be written against a
 * stable contract without waiting for Phase 5.
 */

async function findByNoteId(noteId) {
  throw new Error('reminderRepository.findByNoteId(): pending Phase 5 schema migration');
}

async function create(noteId, reminder) {
  throw new Error('reminderRepository.create(): pending Phase 5 schema migration');
}

async function remove(id) {
  throw new Error('reminderRepository.remove(): pending Phase 5 schema migration');
}

module.exports = { findByNoteId, create, remove };
