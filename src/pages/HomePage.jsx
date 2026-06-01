import { useAppData } from '../hooks/useAppData.js'
import './Pages.css'

function HomePage() {
  const { stats } = useAppData()

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-header__title">Ana Sayfa</h1>
      </header>

      <section className="page-section">
        <div className="dashboard-grid">
          <article className="dashboard-card dashboard-card--users">
            <span className="dashboard-card__icon" aria-hidden="true">👥</span>
            <p className="dashboard-card__value">{stats.userCount}</p>
            <p className="dashboard-card__label">Toplam Kullanıcı</p>
          </article>
          <article className="dashboard-card dashboard-card--announcements">
            <span className="dashboard-card__icon" aria-hidden="true">📢</span>
            <p className="dashboard-card__value">{stats.announcementCount}</p>
            <p className="dashboard-card__label">Toplam Duyuru</p>
          </article>
          <article className="dashboard-card dashboard-card--notifications">
            <span className="dashboard-card__icon" aria-hidden="true">🔔</span>
            <p className="dashboard-card__value">{stats.notificationCount}</p>
            <p className="dashboard-card__label">Toplam Bildirim</p>
          </article>
        </div>
      </section>
    </div>
  )
}

export default HomePage
