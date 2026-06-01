import Announcement from './Announcement.js'

export default class ExamAnnouncement extends Announcement {
  constructor(title, content, targetAudience) {
    super(title, content, targetAudience)
    this.type = 'exam'
  }

  getTypeLabel() {
    return 'Sınav Duyurusu'
  }
}
