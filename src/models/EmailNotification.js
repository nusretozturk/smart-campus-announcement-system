import {
  normalizeUser,
  resolveUserName,
  validateMessage,
} from './notificationUtils.js'

export default class EmailNotification {
  send(user, message) {
    const name = resolveUserName(user)

    if (!name) {
      throw new Error('Bildirim için geçerli bir kullanıcı adı gerekir.')
    }

    const trimmedMessage = validateMessage(message)

    console.log(`[EMAIL] ${name} -> ${trimmedMessage}`)

    return {
      type: 'email',
      user: normalizeUser(user, name),
      message: trimmedMessage,
    }
  }
}
