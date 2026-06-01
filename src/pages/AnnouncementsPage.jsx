import { useState } from 'react'
import { useAppData } from '../hooks/useAppData.js'
import './Pages.css'

const ANNOUNCEMENT_TYPES = [
  { value: 'exam', label: 'Sınav Duyurusu' },
  { value: 'event', label: 'Etkinlik Duyurusu' },
]

const TARGET_AUDIENCE_OPTIONS = [
  { value: 'students', label: 'Sadece Öğrenciler' },
  { value: 'teachers', label: 'Sadece Öğretmenler' },
  { value: 'all', label: 'Tüm Kullanıcılar' },
]

function getTitleFromType(type) {
  return ANNOUNCEMENT_TYPES.find((item) => item.value === type)?.label ?? ''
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

function AnnouncementsPage() {
  const { announcements, publishAnnouncement } = useAppData()
  const [type, setType] = useState('exam')
  const [targetAudience, setTargetAudience] = useState('students')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  function handlePublish(event) {
    event.preventDefault()
    setError('')

    if (!content.trim()) {
      return
    }

    if (!targetAudience) {
      setError('Hedef kitle seçimi zorunludur.')
      return
    }

    try {
      publishAnnouncement({
        type,
        title: getTitleFromType(type),
        content,
        targetAudience,
      })
      setContent('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-header__title">Duyurular</h1>
      </header>

      <section className="page-section">
        <form className="form-card form-card--compact" onSubmit={handlePublish}>
          <label className="form-field">
            <span className="form-label">Duyuru Tipi</span>
            <select
              className="form-input"
              value={type}
              onChange={(event) => setType(event.target.value)}
              required
            >
              {ANNOUNCEMENT_TYPES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span className="form-label">Hedef Kitle</span>
            <select
              className="form-input"
              value={targetAudience}
              onChange={(event) => setTargetAudience(event.target.value)}
              required
            >
              {TARGET_AUDIENCE_OPTIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span className="form-label">Duyuru İçeriği</span>
            <textarea
              className="form-textarea"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Duyuru içeriğini yazın"
              rows={3}
              required
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn--primary">
            Duyuruyu Yayınla
          </button>
        </form>
      </section>

      <section className="page-section">
        {announcements.length === 0 ? (
          <div className="empty-state">
            <p className="empty-title">Henüz duyuru yok</p>
          </div>
        ) : (
          <ul className="announcement-list">
            {announcements.map((announcement) => (
              <li key={announcement.id} className="announcement-card">
                <div className="announcement-card__top">
                  <span className={`badge badge--${announcement.type}`}>
                    {announcement.typeLabel}
                  </span>
                  <time className="announcement-card__date" dateTime={announcement.publishedAt}>
                    {formatDate(announcement.publishedAt)}
                  </time>
                </div>
                <p className="announcement-card__audience">
                  Hedef Kitle:{' '}
                  {announcement.targetAudienceLabel ?? 'Tüm Kullanıcılar'}
                </p>
                <p className="announcement-card__content">{announcement.content}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default AnnouncementsPage
