const reminderService = require('../services/reminderService');

const listReminders = async (req, res) => {
  try {
    const reminders = await reminderService.listForNote(req.params.noteId);
    res.json(reminders);
  } catch (error) {
    console.error('List reminders error:', error);
    res.status(500).json({ message: 'Failed to fetch reminders' });
  }
};

const createReminder = async (req, res) => {
  try {
    const reminder = await reminderService.createForNote(req.params.noteId, req.body);
    res.status(201).json(reminder);
  } catch (error) {
    console.error('Create reminder error:', error);
    res.status(500).json({ message: 'Failed to create reminder' });
  }
};

const deleteReminder = async (req, res) => {
  try {
    const reminder = await reminderService.deleteReminder(req.params.id);
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }
    res.json({ message: 'Reminder deleted successfully' });
  } catch (error) {
    console.error('Delete reminder error:', error);
    res.status(500).json({ message: 'Failed to delete reminder' });
  }
};

module.exports = { listReminders, createReminder, deleteReminder };
