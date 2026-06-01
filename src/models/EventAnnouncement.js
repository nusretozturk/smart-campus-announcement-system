import Announcement from './Announcement.js'

export default class EventAnnouncement extends Announcement {
  constructor(title, content, targetAudience) {
    super(title, content, targetAudience)
    this.type = 'event'
  }

  getTypeLabel() {
    return 'Etkinlik Duyurusu'
  }
}
