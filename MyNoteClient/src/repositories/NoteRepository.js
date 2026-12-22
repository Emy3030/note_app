/**
 * NoteRepository — the contract the rest of the app depends on.
 *
 * The UI (via usecases) and the offline sync engine (Phase 7) only ever
 * talk to this shape. Today there is exactly one implementation
 * (ApiNoteRepository, talking directly to the server). Phase 7 adds
 * SqliteNoteRepository as the primary read/write path, with the API
 * implementation demoted to "what the sync engine pushes/pulls to."
 * Nothing above this layer needs to change when that happens.
 *
 * This is a plain JS "interface" via JSDoc — becomes a real TypeScript
 * interface in Phase 3. Every method returns a Note shaped as:
 *
 *   {
 *     id: string (UUID),
 *     title: string,
 *     text: string,
 *     color: string,
 *     isAutoTitled: boolean,
 *     createdAt: string,
 *     updatedAt: string,
 *     deletedAt: string | null,
 *     version: number,
 *     isDirty: boolean,
 *     lastSyncedAt: string | null,
 *   }
 */
export class NoteRepository {
  /** @returns {Promise<Array>} */
  async list() {
    throw new Error('NoteRepository.list() not implemented');
  }

  /** @param {object} note @returns {Promise<object>} */
  async create(note) {
    throw new Error('NoteRepository.create() not implemented');
  }

  /** @param {object} note @returns {Promise<object>} */
  async update(note) {
    throw new Error('NoteRepository.update() not implemented');
  }

  /** @param {string} id @returns {Promise<void>} */
  async delete(id) {
    throw new Error('NoteRepository.delete() not implemented');
  }
}
