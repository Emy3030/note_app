const pool = require('../config/db');

/**
 * Raw pg access — unchanged in spirit from the original noteController,
 * just moved here and updated for the UUID primary key (see
 * docs/DATA_MODEL.md for why that one change is made now while
 * everything else is deferred to Phase 5's Prisma migration).
 *
 * Deliberately does NOT reference deleted_at/version columns — those
 * are target design (docs/DATA_MODEL.md), not yet applied to the dev
 * database. Phase 5 replaces the body of every method here with Prisma
 * calls; nothing above this layer (noteService, noteController) needs
 * to change when that happens.
 */

async function findAll() {
  const result = await pool.query('SELECT * FROM notes ORDER BY created_at DESC');
  return result.rows;
}

async function create({ id, title, content, color, isAutoTitled }) {
  const result = await pool.query(
    `INSERT INTO notes (id, title, content, color, is_auto_titled)
     VALUES (COALESCE($1, gen_random_uuid()), $2, $3, $4, $5)
     RETURNING *`,
    [id || null, title || '', content || '', color || '#E0E7F4', !!isAutoTitled],
  );
  return result.rows[0];
}

async function update(id, { title, content, color, isAutoTitled }) {
  const result = await pool.query(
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

async function remove(id) {
  const result = await pool.query('DELETE FROM notes WHERE id = $1 RETURNING *', [id]);
  return result.rows[0] || null;
}

module.exports = { findAll, create, update, remove };
