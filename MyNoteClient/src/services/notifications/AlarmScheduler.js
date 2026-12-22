/**
 * AlarmScheduler — will translate a Reminder entity (one_time, daily,
 * every_x_hours, custom_days, etc. — see docs/DATA_MODEL.md on the
 * server for the full recurrence model) into actual scheduled
 * OS-level triggers via NotificationService, using AlarmManager on
 * Android for reliability across Doze/background/killed states.
 *
 * Not implemented yet — reserved for the reminders phase.
 */
export class AlarmScheduler {
  /** @param {object} reminder */
  async schedule(reminder) {
    throw new Error('AlarmScheduler.schedule() not implemented');
  }

  /** @param {string} reminderId */
  async cancel(reminderId) {
    throw new Error('AlarmScheduler.cancel() not implemented');
  }

  /** Re-registers all active reminders — called after device reboot. */
  async rescheduleAll() {
    throw new Error('AlarmScheduler.rescheduleAll() not implemented');
  }
}
