/**
 * AlarmScheduler — will translate a Reminder entity (one_time, daily,
 * every_x_hours, custom_days, etc. — see MyNoteServer/docs/DATA_MODEL.md
 * for the full recurrence model) into actual scheduled OS-level
 * triggers via NotificationService, using AlarmManager on Android for
 * reliability across Doze/background/killed states.
 *
 * Not implemented yet — reserved for the reminders phase.
 */

// Mirrors MyNoteServer's Reminder shape (see server src/types/note.ts) —
// kept as a local type for now rather than a shared package, since the
// client and server don't share a build step yet.
export interface Reminder {
  id: string;
  noteId: string;
  isEnabled: boolean;
  recurrenceType: string;
  interval: number | null;
  customDays: string[] | null;
  startDate: string;
  endDate: string | null;
  timeOfDay: string | null;
  repeatCount: number | null;
}

export abstract class AlarmScheduler {
  abstract schedule(reminder: Reminder): Promise<void>;
  abstract cancel(reminderId: string): Promise<void>;
  /** Re-registers all active reminders — called after device reboot. */
  abstract rescheduleAll(): Promise<void>;
}
