import NotificationFactory from '../factories/NotificationFactory.js'
import StorageService from '../services/StorageService.js'
import { getTargetAudienceLabel } from '../models/announcementAudience.js'

class NotificationCenter {
  static #instance = null

  constructor() {
    if (NotificationCenter.#instance) {
      return NotificationCenter.#instance
    }

    this._history = StorageService.getNotifications()
    NotificationCenter.#instance = this
  }

  static getInstance() {
    if (!NotificationCenter.#instance) {
      NotificationCenter.#instance = new NotificationCenter()
    }
    return NotificationCenter.#instance
  }

  static getSupportedTypes() {
    return NotificationFactory.getSupportedTypes()
  }

  sendNotification(notificationType, user, message, audienceContext = {}) {
    if (!user?.name) {
      throw new Error('Bildirim için geçerli bir kullanıcı nesnesi gerekir: { role, name }')
    }

    const notification = NotificationFactory.createNotification(notificationType)
    const result = notification.send(user, message)

    const targetAudience = audienceContext.targetAudience ?? 'all'

    const record = {
      id: crypto.randomUUID(),
      notificationType: result.type,
      user: {
        role: user.role,
        name: result.user.name,
      },
      message: result.message,
      targetAudience,
      targetAudienceLabel:
        audienceContext.targetAudienceLabel ??
        getTargetAudienceLabel(targetAudience),
      sentAt: new Date().toISOString(),
    }

    this._history.unshift(record)
    this._saveHistory()

    return record
  }

  _saveHistory() {
    StorageService.saveNotifications(this._history)
  }

  getHistory() {
    return [...this._history]
  }

  clearHistory() {
    this._history = []
    this._saveHistory()
  }
}

export default NotificationCenter
