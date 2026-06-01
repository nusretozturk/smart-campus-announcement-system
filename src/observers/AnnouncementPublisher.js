import { getTargetAudienceLabel, shouldNotifyObserver } from '../models/announcementAudience.js'

export default class AnnouncementPublisher {
  constructor() {
    this.observers = []
  }

  subscribe(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer)
      console.log(
        `[Publisher] Observer kaydedildi: ${observer.constructor.name}`,
      )
    }
    return observer
  }

  unsubscribe(observer) {
    const previousLength = this.observers.length
    this.observers = this.observers.filter((item) => item !== observer)

    if (this.observers.length < previousLength) {
      console.log(
        `[Publisher] Observer kaldırıldı: ${observer.constructor.name}`,
      )
    }
  }

  notify(announcement) {
    const targetAudience = announcement.targetAudience ?? 'all'
    const targetLabel =
      announcement.targetAudienceLabel ?? getTargetAudienceLabel(targetAudience)

    const eligibleObservers = this.observers.filter((observer) =>
      shouldNotifyObserver(observer, targetAudience),
    )

    console.log(
      `[Publisher] Hedef kitle: ${targetLabel} — ${eligibleObservers.length} observer bilgilendiriliyor`,
    )

    eligibleObservers.forEach((observer) => observer.update(announcement))
  }

  publish(announcement) {
    console.log(
      `[Publisher] Yeni duyuru yayınlandı: "${announcement.title}"`,
    )
    this.notify(announcement)
  }
}
