import Observer from './Observer.js'
import NotificationCenter from '../singleton/NotificationCenter.js'
import Teacher from '../models/Teacher.js'
import { buildAnnouncementMessage } from './notificationHelpers.js'

export default class TeacherObserver extends Observer {
  constructor(user) {
    super()

    if (!(user instanceof Teacher)) {
      throw new TypeError('TeacherObserver yalnızca Teacher nesnesi kabul eder.')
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
