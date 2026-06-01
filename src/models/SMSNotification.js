import {
  normalizeUser,
  resolveUserName,
  validateMessage,
} from './notificationUtils.js'

export default class SMSNotification {
  send(user, message) {
    const name = resolveUserName(user)

    if (!name) {
      throw new Error('Bildirim için geçerli bir kullanıcı adı gerekir.')
    }

    const trimmedMessage = validateMessage(message)

    console.log(`[SMS] ${name} -> ${trimmedMessage}`)

    return {
      type: 'sms',
      user: normalizeUser(user, name),
      message: trimmedMessage,
    }
  }
}
