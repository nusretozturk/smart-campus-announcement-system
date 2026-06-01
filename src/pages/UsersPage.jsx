import { useState } from 'react'
import { useAppData } from '../hooks/useAppData.js'
import './Pages.css'

const ROLE_OPTIONS = [
  { value: 'student', label: 'Öğrenci' },
  { value: 'teacher', label: 'Öğretmen' },
]

const PREFERENCE_OPTIONS = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'mobile', label: 'Mobil Bildirim' },
]

const PREFERENCE_LABELS = {
  email: 'Email',
  sms: 'SMS',
  mobile: 'Mobil',
}

function UsersPage() {
  const { users, addUser, removeUser } = useAppData()
  const [name, setName] = useState('')
  const [roleType, setRoleType] = useState('student')
  const [notificationPreference, setNotificationPreference] = useState('email')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    try {
      addUser({ name, roleType, notificationPreference })
      setName('')
      setRoleType('student')
      setNotificationPreference('email')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-header__title">Kullanıcılar</h1>
      </header>

      <section className="page-section">
        <form className="form-card form-card--compact" onSubmit={handleSubmit}>
          <label className="form-field">
            <span className="form-label">Ad Soyad</span>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ad Soyad"
              required
            />
          </label>

          <div className="form-row">
            <label className="form-field">
              <span className="form-label">Rol</span>
              <select
                className="form-input"
                value={roleType}
                onChange={(event) => setRoleType(event.target.value)}
              >
                {ROLE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span className="form-label">Bildirim</span>
              <select
                className="form-input"
                value={notificationPreference}
                onChange={(event) => setNotificationPreference(event.target.value)}
              >
                {PREFERENCE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn--primary">
            Kullanıcı Ekle
          </button>
        </form>
      </section>

      <section className="page-section">
        {users.length === 0 ? (
          <div className="empty-state">
            <p className="empty-title">Kullanıcı bulunmuyor</p>
          </div>
        ) : (
          <ul className="user-list">
            {users.map((user) => (
              <li key={user.id} className="user-card">
                <div className="user-card__avatar" aria-hidden="true">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="user-card__body">
                  <p className="user-card__name">{user.name}</p>
                  <p className="user-card__meta">
                    {user.role} · {PREFERENCE_LABELS[user.notificationPreference]}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn--danger btn--sm"
                  onClick={() => removeUser(user.id)}
                  aria-label={`${user.name} kullanıcısını sil`}
                >
                  Sil
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default UsersPage
