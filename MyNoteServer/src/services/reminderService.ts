import * as reminderRepository from '../repositories/reminderRepository';
import { CreateReminderInput } from '../types/note';

export async function listForNote(noteId: string) {
  return reminderRepository.findByNoteId(noteId);
}

export async function createForNote(noteId: string, reminder: CreateReminderInput) {
  return reminderRepository.create(noteId, reminder);
}

export async function deleteReminder(id: string) {
  return reminderRepository.remove(id);
}
