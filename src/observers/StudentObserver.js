import Observer from './Observer.js'
import NotificationCenter from '../singleton/NotificationCenter.js'
import Student from '../models/Student.js'
import { buildAnnouncementMessage } from './notificationHelpers.js'

export default class StudentObserver extends Observer {
  constructor(user) {
    super()

    if (!(user instanceof Student)) {
      throw new TypeError('StudentObserver yalnızca Student nesnesi kabul eder.')
    }

    this.user = user
    this.notificationCenter = NotificationCenter.getInstance()
  }

  update(announcement) {
    this.notificationCenter.sendNotification(
      this.user.notificationPreference,
      this.user.toNotificationUser(),
      buildAnnouncementMessage(announcement),
      {
        targetAudience: announcement.targetAudience,
        targetAudienceLabel: announcement.targetAudienceLabel,
      },
    )
  }
}
