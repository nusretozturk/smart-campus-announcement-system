import {
  getTargetAudienceLabel,
  validateTargetAudience,
} from './announcementAudience.js'

/**
 * Temel duyuru sınıfı.
 * Alt sınıflar tarafından genişletilir; doğrudan örneklenemez.
 */
export default class Announcement {
  constructor(title, content, targetAudience) {
    if (new.target === Announcement) {
      throw new TypeError('Announcement temel sınıfı doğrudan örneklenemez.')
    }

    this.id = crypto.randomUUID()
    this.title = title.trim()
    this.content = content.trim()
    this.targetAudience = validateTargetAudience(targetAudience)
    this.publishedAt = new Date().toISOString()
    this.type = 'general'
  }

  getTypeLabel() {
    throw new Error('getTypeLabel() metodu alt sınıflar tarafından uygulanmalıdır.')
  }

  getTargetAudienceLabel() {
    return getTargetAudienceLabel(this.targetAudience)
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      content: this.content,
      type: this.type,
      typeLabel: this.getTypeLabel(),
      targetAudience: this.targetAudience,
      targetAudienceLabel: this.getTargetAudienceLabel(),
      publishedAt: this.publishedAt,
    }
  }
}
