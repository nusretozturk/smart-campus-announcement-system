import announcementService from '../services/AnnouncementService.js'
import './Pages.css'

const PREFERENCE_LABELS = {
  email: 'E-posta',
  sms: 'SMS',
  mobile: 'Mobil',
}

function ProfilePage() {
  const users = announcementService.getUsers()
  const primaryUser = users[0]

  return (
    <div className="page">
      <header className="page-header page-header--center">
        <div className="profile-avatar" aria-hidden="true">
          {primaryUser?.name?.charAt(0) ?? '?'}
        </div>
        <h1 className="page-title">Profil</h1>
        <p className="page-subtitle">Kayıtlı kullanıcılar</p>
      </header>

      <section className="page-section">
        <h2 className="section-title">Kullanıcı Listesi</h2>
        <ul className="profile-menu">
          {users.map((user) => (
            <li key={user.id} className="profile-menu-item profile-menu-item--stacked">
              <div className="profile-menu-row">
                <span className="profile-menu-label">{user.role}</span>
                <span className="profile-menu-value">{user.name}</span>
              </div>
              <div className="profile-menu-row">
                <span className="profile-menu-label">ID</span>
                <span className="profile-menu-value">{user.id}</span>
              </div>
              <div className="profile-menu-row">
                <span className="profile-menu-label">Bildirim Tercihi</span>
                <span className="profile-menu-value">
                  {PREFERENCE_LABELS[user.notificationPreference]}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default ProfilePage
