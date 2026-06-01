import { useState } from 'react'
import BottomNavigation from './components/BottomNavigation'
import HomePage from './pages/HomePage'
import UsersPage from './pages/UsersPage'
import AnnouncementsPage from './pages/AnnouncementsPage'
import NotificationsPage from './pages/NotificationsPage'
import './App.css'

const PAGES = {
  home: HomePage,
  users: UsersPage,
  announcements: AnnouncementsPage,
  notifications: NotificationsPage,
}

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const ActivePage = PAGES[activeTab]

  return (
    <div className="app-shell">
      <div className="mobile-frame">
        <header className="app-header">
          <div className="app-header__brand">
            <span className="app-header__logo" aria-hidden="true">🎓</span>
            <p className="app-header__title">Smart Campus</p>
          </div>
        </header>

        <main className="app-content">
          <ActivePage />
        </main>

        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  )
}

export default App
