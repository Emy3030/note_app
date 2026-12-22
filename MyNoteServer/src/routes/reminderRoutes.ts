import { Router } from 'express';
import { listReminders, createReminder, deleteReminder } from '../controllers/reminderController';

const router = Router();

// Mounted at /api in server.ts — paths are fully spelled out here so
// this router works whether or not it stays merged with note routes.
router.get('/notes/:noteId/reminders', listReminders);
router.post('/notes/:noteId/reminders', createReminder);
router.delete('/reminders/:id', deleteReminder);

export default router;
