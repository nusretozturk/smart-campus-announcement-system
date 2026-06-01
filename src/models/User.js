export const NOTIFICATION_PREFERENCES = ['email', 'sms', 'mobile']

export default class User {
  constructor(id, name, role, notificationPreference) {
    if (new.target === User) {
      throw new TypeError('User temel sınıfı doğrudan örneklenemez.')
    }

    this.id = id
    this.name = name
    this.role = role
    this.notificationPreference = User.validateNotificationPreference(
      notificationPreference,
    )
  }

  static validateNotificationPreference(preference) {
    const normalized = preference?.toLowerCase()

    if (!NOTIFICATION_PREFERENCES.includes(normalized)) {
      throw new Error(
        `Geçersiz bildirim tercihi: "${preference}". Desteklenen değerler: ${NOTIFICATION_PREFERENCES.join(', ')}`,
      )
    }

    return normalized
  }

  toNotificationUser() {
    return {
      role: this.role,
      name: this.name,
    }
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      role: this.role,
      notificationPreference: this.notificationPreference,
    }
  }
}
