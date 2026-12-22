const pool = require("../config/db");

const getNotes = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM notes ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Get notes error:", error);
    res.status(500).json({ message: "Failed to fetch notes" });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content, color, isAutoTitled } = req.body;

    const result = await pool.query(
      `INSERT INTO notes (title, content, color, is_auto_titled)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [title || "", content || "", color || "#E0E7F4", !!isAutoTitled]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Create note error:", error);
    res.status(500).json({ message: "Failed to create note" });
  }
};

const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, color, isAutoTitled } = req.body;

    const result = await pool.query(
      `UPDATE notes
       SET title = $1,
           content = $2,
           color = $3,
           is_auto_titled = $4,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING *`,
      [title || "", content || "", color || "#E0E7F4", !!isAutoTitled, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update note error:", error);
    res.status(500).json({ message: "Failed to update note" });
  }
};

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM notes WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Delete note error:", error);
    res.status(500).json({ message: "Failed to delete note" });
  }
};

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
};