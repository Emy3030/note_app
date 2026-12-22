import * as noteRepository from '../repositories/noteRepository';
import { CreateNoteInput, UpdateNoteInput } from '../types/note';

export async function listNotes() {
  return noteRepository.findAll();
}

export async function createNote(payload: CreateNoteInput) {
  return noteRepository.create(payload);
}

export async function updateNote(id: string, payload: UpdateNoteInput) {
  return noteRepository.update(id, payload);
}

export async function deleteNote(id: string) {
  return noteRepository.remove(id);
}
