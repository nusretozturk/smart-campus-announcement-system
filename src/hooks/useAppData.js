import { useEffect, useState } from 'react'
import announcementService from '../services/AnnouncementService.js'
import NotificationCenter from '../singleton/NotificationCenter.js'

export function useAppData() {
  const [version, setVersion] = useState(0)

  useEffect(() => {
    return announcementService.subscribe(() => {
      setVersion((current) => current + 1)
    })
  }, [])

  return {
    version,
    users: announcementService.getUsers(),
    announcements: announcementService.getAnnouncements(),
    notifications: NotificationCenter.getInstance().getHistory(),
    stats: announcementService.getStats(),
    addUser: (payload) => announcementService.addUser(payload),
    removeUser: (userId) => announcementService.removeUser(userId),
    publishAnnouncement: (payload) => announcementService.publishAnnouncement(payload),
  }
}
