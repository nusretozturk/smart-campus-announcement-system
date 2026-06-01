import AnnouncementPublisher from '../observers/AnnouncementPublisher.js'
import StudentObserver from '../observers/StudentObserver.js'
import TeacherObserver from '../observers/TeacherObserver.js'
import AnnouncementFactory from '../factories/AnnouncementFactory.js'
import Student from '../models/Student.js'
import Teacher from '../models/Teacher.js'
import { sampleUsers } from '../models/sampleUsers.js'
import NotificationCenter from '../singleton/NotificationCenter.js'
import StorageService from './StorageService.js'

class AnnouncementService {
  constructor() {
    this.publisher = new AnnouncementPublisher()
    this.listeners = new Set()
    this._observerMap = new Map()
    this.users = this._loadUsers()
    this.announcements = StorageService.getAnnouncements()
    this._registerObservers()
  }

  subscribe(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  _notify() {
    this.listeners.forEach((listener) => listener())
  }

  _loadUsers() {
    const stored = StorageService.getUsers()

    if (!stored?.length) {
      const defaults = sampleUsers.map((user) => ({
        ...user.toJSON(),
        userType: user instanceof Student ? 'student' : 'teacher',
      }))
      StorageService.saveUsers(defaults)
      return [...sampleUsers]
    }

    return stored.map((item) => this._deserializeUser(item))
  }

  _deserializeUser(data) {
    if (data.userType === 'student' || data.role === 'Öğrenci') {
      return new Student(data.id, data.name, data.notificationPreference)
    }

    return new Teacher(data.id, data.name, data.notificationPreference)
  }

  _serializeUser(user) {
    return {
      ...user.toJSON(),
      userType: user instanceof Student ? 'student' : 'teacher',
    }
  }

  _saveUsers() {
    StorageService.saveUsers(this.users.map((user) => this._serializeUser(user)))
  }

  _saveAnnouncements() {
    StorageService.saveAnnouncements(this.announcements)
  }

  _nextUserId() {
    if (!this.users.length) {
      return 1
    }

    return Math.max(...this.users.map((user) => Number(user.id) || 0)) + 1
  }

  _registerObservers() {
    this.users.forEach((user) => this._subscribeUser(user))
  }

  _subscribeUser(user) {
    if (this._observerMap.has(String(user.id))) {
      return
    }

    let observer

    if (user instanceof Student) {
      observer = new StudentObserver(user)
    } else if (user instanceof Teacher) {
      observer = new TeacherObserver(user)
    } else {
      return
    }

    this.publisher.subscribe(observer)
    this._observerMap.set(String(user.id), observer)
  }

  _unsubscribeUser(userId) {
    const key = String(userId)
    const observer = this._observerMap.get(key)

    if (observer) {
      this.publisher.unsubscribe(observer)
      this._observerMap.delete(key)
    }
  }

  getUsers() {
    return this.users.map((user) => user.toJSON())
  }

  getStats() {
    return {
      userCount: this.users.length,
      announcementCount: this.announcements.length,
      notificationCount: this._getNotificationCount(),
    }
  }

  _getNotificationCount() {
    return NotificationCenter.getInstance().getHistory().length
  }

  addUser({ name, roleType, notificationPreference }) {
    const trimmedName = name.trim()

    if (!trimmedName) {
      throw new Error('Ad Soyad alanı zorunludur.')
    }

    const id = this._nextUserId()
    const user =
      roleType === 'teacher'
        ? new Teacher(id, trimmedName, notificationPreference)
        : new Student(id, trimmedName, notificationPreference)

    this.users.push(user)
    this._subscribeUser(user)
    this._saveUsers()
    this._notify()

    return user.toJSON()
  }

  removeUser(userId) {
    this._unsubscribeUser(userId)
    this.users = this.users.filter((user) => String(user.id) !== String(userId))
    this._saveUsers()
    this._notify()
  }

  publishAnnouncement({ type, title, content, targetAudience }) {
    if (!targetAudience) {
      throw new Error('Hedef kitle seçimi zorunludur.')
    }

    const announcement = AnnouncementFactory.createAnnouncement(
      type,
      title,
      content,
      targetAudience,
    )
    return this.publishAnnouncementInstance(announcement)
  }

  publishAnnouncementInstance(announcement) {
    const payload = announcement.toJSON()

    this.announcements.unshift(payload)
    this._saveAnnouncements()
    this.publisher.publish(payload)
    this._notify()

    return payload
  }

  getAnnouncements() {
    return [...this.announcements]
  }
}

const announcementService = new AnnouncementService()

export default announcementService
