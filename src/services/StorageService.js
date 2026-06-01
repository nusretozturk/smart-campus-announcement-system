const KEYS = {
  users: 'smart-campus-users',
  announcements: 'smart-campus-announcements',
  notifications: 'smart-campus-notifications',
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) {
      return fallback
    }
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

const StorageService = {
  getUsers() {
    return read(KEYS.users, null)
  },

  saveUsers(users) {
    write(KEYS.users, users)
  },

  getAnnouncements() {
    return read(KEYS.announcements, [])
  },

  saveAnnouncements(announcements) {
    write(KEYS.announcements, announcements)
  },

  getNotifications() {
    return read(KEYS.notifications, [])
  },

  saveNotifications(notifications) {
    write(KEYS.notifications, notifications)
  },
}

export default StorageService
