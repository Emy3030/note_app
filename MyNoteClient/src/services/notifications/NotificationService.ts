/**
 * NotificationService — will wrap react-native-notify-kit (the
 * Invertase-endorsed, actively maintained fork of the now-archived
 * Notifee — see architecture notes) to display, update, and cancel
 * local notifications. AlarmScheduler (this folder) decides *when* a
 * reminder should fire; this service is only responsible for *what the
 * user sees* when it does.
 *
 * Not implemented yet — reserved for the reminders phase, once the
 * `reminders` table exists (Phase 5) and there's real data to notify
 * about.
 */
export interface DisplayNotificationParams {
  id: string;
  title: string;
  body: string;
}

export abstract class NotificationService {
  abstract display(params: DisplayNotificationParams): Promise<void>;
  abstract cancel(notificationId: string): Promise<void>;
}
