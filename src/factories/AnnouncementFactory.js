import ExamAnnouncement from '../models/ExamAnnouncement.js'
import EventAnnouncement from '../models/EventAnnouncement.js'

const SUPPORTED_TYPES = ['exam', 'event']

export default class AnnouncementFactory {
  static createAnnouncement(type, title, content, targetAudience) {
    switch (type) {
      case 'exam':
        return new ExamAnnouncement(title, content, targetAudience)
      case 'event':
        return new EventAnnouncement(title, content, targetAudience)
      default:
        throw new Error(
          `Geçersiz duyuru tipi: "${type}". Desteklenen tipler: ${SUPPORTED_TYPES.join(', ')}`,
        )
    }
  }
}
