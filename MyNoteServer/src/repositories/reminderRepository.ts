import { Reminder, CreateReminderInput } from '../types/note';

export async function findByNoteId(_noteId: string): Promise<Reminder[]> {
  throw new Error('reminderRepository.findByNoteId(): pending Phase 5 schema migration');
}

export async function create(_noteId: string, _reminder: CreateReminderInput): Promise<Reminder> {
  throw new Error('reminderRepository.create(): pending Phase 5 schema migration');
}

export async function remove(_id: string): Promise<Reminder | null> {
  throw new Error('reminderRepository.remove(): pending Phase 5 schema migration');
}
