import { pool } from '../config/db';
import { Note, CreateNoteInput, UpdateNoteInput } from '../types/note';

export async function findAll(): Promise<Note[]> {
  const result = await pool.query<Note>('SELECT * FROM notes ORDER BY created_at DESC');
  return result.rows;
}

export async function create({ id, title, content, color, isAutoTitled }: CreateNoteInput): Promise<Note> {
  const result = await pool.query<Note>(
    `INSERT INTO notes (id, title, content, color, is_auto_titled)
     VALUES (COALESCE($1, gen_random_uuid()), $2, $3, $4, $5)
     RETURNING *`,
    [id || null, title || '', content || '', color || '#E0E7F4', !!isAutoTitled],
  );
  return result.rows[0];
}

export async function update(id: string, { title, content, color, isAutoTitled }: UpdateNoteInput): Promise<Note | null> {
  const result = await pool.query<Note>(
    `UPDATE notes
     SET title = $1,
         content = $2,
         color = $3,
         is_auto_titled = $4,
         updated_at = now()
     WHERE id = $5
     RETURNING *`,
    [title || '', content || '', color || '#E0E7F4', !!isAutoTitled, id],
  );
  return result.rows[0] || null;
}

export async function remove(id: string): Promise<Note | null> {
  const result = await pool.query<Note>('DELETE FROM notes WHERE id = $1 RETURNING *', [id]);
  return result.rows[0] || null;
}
