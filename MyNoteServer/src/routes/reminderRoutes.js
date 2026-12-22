const express = require('express');
const router = express.Router();

const {
  listReminders,
  createReminder,
  deleteReminder,
} = require('../controllers/reminderController');

// Mounted at /api in server.js — paths are fully spelled out here so
// this router works whether or not it stays merged with note routes.
router.get('/notes/:noteId/reminders', listReminders);
router.post('/notes/:noteId/reminders', createReminder);
router.delete('/reminders/:id', deleteReminder);

module.exports = router;
