import {
  normalizeUser,
  resolveUserName,
  validateMessage,
} from './notificationUtils.js'

export default class MobileNotification {
  send(user, message) {
    const name = resolveUserName(user)

    if (!name) {
      throw new Error('Bildirim için geçerli bir kullanıcı adı gerekir.')
    }

    const trimmedMessage = validateMessage(message)

    console.log(`[MOBILE] ${name} -> ${trimmedMessage}`)

    return {
      type: 'mobile',
      user: normalizeUser(user, name),
      message: trimmedMessage,
    }
  }
}
