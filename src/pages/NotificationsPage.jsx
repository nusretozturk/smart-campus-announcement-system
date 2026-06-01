import { useAppData } from '../hooks/useAppData.js'
import './Pages.css'

const TYPE_LABELS = {
  email: 'Email',
  sms: 'SMS',
  mobile: 'Mobil',
}

function formatDate(isoString) {
  return new Date(isoString).toLocaleString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function NotificationsPage() {
  const { notifications } = useAppData()

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-header__title">Bildirimler</h1>
      </header>

      <section className="page-section">
        {notifications.length === 0 ? (
          <div className="empty-state">
            <p className="empty-title">Bildirim bulunmuyor</p>
          </div>
        ) : (
          <ul className="notification-list">
            {notifications.map((notification) => (
              <li key={notification.id} className="notification-card">
                <div className="notification-card__header">
                  <span className={`badge badge--${notification.notificationType}`}>
                    {TYPE_LABELS[notification.notificationType]}
                  </span>
                  <time className="notification-card__date" dateTime={notification.sentAt}>
                    {formatDate(notification.sentAt)}
                  </time>
                </div>
                <p className="notification-card__user">{notification.user.name}</p>
                <p className="notification-card__audience">
                  Hedef Kitle: {notification.targetAudienceLabel ?? 'Tüm Kullanıcılar'}
                </p>
                <p className="notification-card__message">{notification.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default NotificationsPage
