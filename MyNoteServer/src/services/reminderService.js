const reminderRepository = require('../repositories/reminderRepository');

async function listForNote(noteId) {
  return reminderRepository.findByNoteId(noteId);
}

async function createForNote(noteId, reminder) {
  return reminderRepository.create(noteId, reminder);
}

async function deleteReminder(id) {
  return reminderRepository.remove(id);
}

module.exports = { listForNote, createForNote, deleteReminder };
