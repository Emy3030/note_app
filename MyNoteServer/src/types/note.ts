export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  is_auto_titled: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateNoteInput {
  id?: string;
  title?: string;
  content?: string;
  color?: string;
  isAutoTitled?: boolean;
}

export interface UpdateNoteInput {
  title?: string;
  content?: string;
  color?: string;
  isAutoTitled?: boolean;
}

// Target shape once the `reminders` table exists (Phase 5) —
// see docs/DATA_MODEL.md. Declared now so reminderService/controller
// are already typed against the real contract.
export type RecurrenceType =
  | 'one_time'
  | 'hourly'
  | 'every_x_hours'
  | 'daily'
  | 'every_x_days'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'weekdays'
  | 'weekends'
  | 'custom_days'
  | 'custom';

export interface Reminder {
  id: string;
  note_id: string;
  is_enabled: boolean;
  recurrence_type: RecurrenceType;
  interval: number | null;
  custom_days: string[] | null;
  start_date: string;
  end_date: string | null;
  time_of_day: string | null;
  repeat_count: number | null;
  notification_sound: string | null;
  vibration_enabled: boolean;
  snooze_minutes: number | null;
  created_at: string;
  updated_at: string;
}

export interface CreateReminderInput {
  isEnabled?: boolean;
  recurrenceType: RecurrenceType;
  interval?: number | null;
  customDays?: string[] | null;
  startDate: string;
  endDate?: string | null;
  timeOfDay?: string | null;
  repeatCount?: number | null;
  notificationSound?: string | null;
  vibrationEnabled?: boolean;
  snoozeMinutes?: number | null;
}
