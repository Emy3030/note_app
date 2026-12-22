export interface Note {
  id: string;
  title: string;
  text: string;
  color: string;
  isAutoTitled: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  version: number;
  isDirty: boolean;
  lastSyncedAt: string | null;
}

// What a screen passes in when creating/editing a note — a subset of
// Note, since sync-metadata fields (version, isDirty, etc.) are managed
// by the repository layer, not typed in by the UI.
export interface NoteInput {
  id: string;
  title: string;
  text: string;
  color: string;
  isAutoTitled: boolean;
}

// Raw shape returned by the server (snake_case + not-yet-existing
// sync columns are optional, since the live dev schema doesn't have
// them yet — see MyNoteServer/docs/DATA_MODEL.md).
export interface ServerNoteRow {
  id: string;
  title?: string;
  content?: string;
  color?: string;
  is_auto_titled?: boolean;
  isAutoTitled?: boolean;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
  version?: number;
}
