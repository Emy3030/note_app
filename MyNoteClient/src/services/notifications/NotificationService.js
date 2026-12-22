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
 * about. Deliberately given its own file now so screens/AlarmScheduler
 * can be written against a stable interface later without another
 * restructure.
 */
export class NotificationService {
  /** @param {{id: string, title: string, body: string}} params */
  async display(params) {
    throw new Error('NotificationService.display() not implemented');
  }

  /** @param {string} notificationId */
  async cancel(notificationId) {
    throw new Error('NotificationService.cancel() not implemented');
  }
}
