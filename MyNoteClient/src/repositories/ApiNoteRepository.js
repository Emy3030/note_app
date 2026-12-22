import apiClient from '../api/apiClient';
import { NoteRepository } from './NoteRepository';
import { generateId } from '../utils/uuid';

const DEFAULT_COLOR = '#E0E7F4';

/**
 * Maps a server row (snake_case, Postgres) to the app-wide Note shape
 * (camelCase, includes sync metadata). This is the one place that
 * needs to change if the server's field names change.
 */
function fromServer(row) {
  return {
    id: row.id,
    title: row.title || '',
    text: row.content || '',
    color: row.color || DEFAULT_COLOR,
    isAutoTitled: row.is_auto_titled ?? row.isAutoTitled ?? false,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at ?? null,
    version: row.version ?? 1,
    isDirty: false,
    lastSyncedAt: new Date().toISOString(),
  };
}

function toServerPayload(note) {
  return {
    id: note.id,
    title: note.title,
    content: note.text,
    color: note.color,
    isAutoTitled: note.isAutoTitled,
  };
}

export class ApiNoteRepository extends NoteRepository {
  async list() {
    const response = await apiClient.get('/notes');
    return response.data.map(fromServer);
  }

  async create(note) {
    const id = note.id || generateId();
    const response = await apiClient.post('/notes', {
      ...toServerPayload(note),
      id,
    });
    return fromServer(response.data);
  }

  async update(note) {
    const response = await apiClient.put(`/notes/${note.id}`, toServerPayload(note));
    return fromServer(response.data);
  }

  async delete(id) {
    await apiClient.delete(`/notes/${id}`);
  }
}
