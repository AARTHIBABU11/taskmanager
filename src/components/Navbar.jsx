import React from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

const PAGE_TITLES = {
  '/dashboard': { title: 'Dashboard', icon: '⊞' },
  '/tasks': { title: 'Tasks', icon: '✓' },
  '/analytics': { title: 'Analytics', icon: '◈' },
  '/profile': { title: 'Profile', icon: '◉' },
}

export default function Navbar({ onMenuClick }) {
  const { user } = useAuth()
  const location = useLocation()
  const page = PAGE_TITLES[location.pathname] || { title: 'TaskFlow', icon: '⊞' }
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'

  return (
    <header className="navbar glass">
      <div className="navbar-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <span /><span /><span />
        </button>
        <div className="navbar-page">
          <span className="navbar-icon">{page.icon}</span>
          <span className="navbar-title">{page.title}</span>
        </div>
      </div>
      <div className="navbar-right">
        <div className="navbar-date">{today}</div>
        <div className="navbar-user">
          <div className="nb-avatar">{initials}</div>
          <span className="nb-name">{user?.name?.split(' ')[0]}</span>
        </div>
      </div>
    </header>
  )
}
