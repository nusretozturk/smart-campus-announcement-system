import EmailNotification from '../models/EmailNotification.js'
import SMSNotification from '../models/SMSNotification.js'
import MobileNotification from '../models/MobileNotification.js'

const SUPPORTED_TYPES = ['email', 'sms', 'mobile']

export default class NotificationFactory {
  static getSupportedTypes() {
    return [...SUPPORTED_TYPES]
  }

  static createNotification(type) {
    switch (type.toLowerCase()) {
      case 'email':
        return new EmailNotification()
      case 'sms':
        return new SMSNotification()
      case 'mobile':
        return new MobileNotification()
      default:
        throw new Error(
          `Geçersiz bildirim türü: "${type}". Desteklenen türler: ${SUPPORTED_TYPES.join(', ')}`,
        )
    }
  }
}
