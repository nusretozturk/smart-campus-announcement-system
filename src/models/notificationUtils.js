export function resolveUserName(user) {
  if (typeof user === 'string') {
    return user.trim()
  }

  return user?.name?.trim() ?? ''
}

export function validateMessage(message) {
  const trimmedMessage = message?.trim() ?? ''

  if (!trimmedMessage) {
    throw new Error('Bildirim mesajı boş olamaz.')
  }

  return trimmedMessage
}

export function normalizeUser(user, name) {
  if (typeof user === 'string') {
    return { name }
  }

  return { ...user, name }
}
