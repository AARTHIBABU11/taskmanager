import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTask } from '../context/TaskContext'
import { useToast } from '../components/Toast'
import './Profile.css'

export default function Profile() {
  const { user } = useAuth()
  const { getStats, tasks, darkMode, setDarkMode } = useTask()
  const { addToast } = useToast()
  const stats = getStats()

  const [editName, setEditName] = useState(false)
  const [name, setName] = useState(user?.name || '')

  const createdAt = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'N/A'

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'

  const handleSaveName = () => {
    if (!name.trim()) return
    const users = JSON.parse(localStorage.getItem('taskflow_users') || '[]')
    const updated = users.map(u => u.id === user.id ? { ...u, name: name.trim() } : u)
    localStorage.setItem('taskflow_users', JSON.stringify(updated))
    const session = JSON.parse(localStorage.getItem('taskflow_session') || '{}')
    localStorage.setItem('taskflow_session', JSON.stringify({ ...session, name: name.trim() }))
    addToast('Name updated. Refresh to see changes everywhere.', 'info')
    setEditName(false)
  }

  const profileStats = [
    { label: 'Total Tasks', value: stats.total, icon: '◫', color: '#3b82f6' },
    { label: 'Completed', value: stats.completed, icon: '✓', color: '#10b981' },
    { label: 'Pending', value: stats.pending, icon: '◷', color: '#f59e0b' },
    { label: 'Productivity', value: `${stats.productivity}%`, icon: '↑', color: '#6366f1' },
  ]

  return (
    <div className="page-content animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">Manage your account and preferences</p>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-main">
          <div className="profile-card glass">
            <div className="profile-avatar-section">
              <div className="profile-avatar">{initials}</div>
              <div className="profile-identity">
                {editName ? (
                  <div className="edit-name-row">
                    <input
                      className="form-input"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      style={{ fontSize: '18px', fontWeight: 700, padding: '8px 12px' }}
                      autoFocus
                    />
                    <button className="btn btn-primary" onClick={handleSaveName} style={{ padding: '8px 16px' }}>Save</button>
                    <button className="btn btn-secondary" onClick={() => setEditName(false)} style={{ padding: '8px 16px' }}>Cancel</button>
                  </div>
                ) : (
                  <div className="profile-name-row">
                    <h2 className="profile-name">{user?.name}</h2>
                    <button className="edit-inline-btn" onClick={() => setEditName(true)}>✎ Edit</button>
                  </div>
                )}
                <div className="profile-email">{user?.email}</div>
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-row">
                <span className="detail-label">Account created</span>
                <span className="detail-value">{createdAt}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">User ID</span>
                <span className="detail-value mono">#{user?.id?.slice(-8)}</span>
              </div>
            </div>
          </div>

          <div className="profile-stats-grid">
            {profileStats.map((s, i) => (
              <div key={i} className="profile-stat glass">
                <span style={{ fontSize: 24, color: s.color }}>{s.icon}</span>
                <div className="profile-stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="profile-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-sidebar">
          <div className="settings-card glass">
            <h3 className="settings-title">Appearance</h3>
            <div className="theme-toggles">
              <button
                className={`theme-btn ${!darkMode ? 'theme-active' : ''}`}
                onClick={() => setDarkMode(false)}
              >
                <span className="theme-icon">☀</span>
                <span>Light Mode</span>
                {!darkMode && <span className="theme-check">✓</span>}
              </button>
              <button
                className={`theme-btn ${darkMode ? 'theme-active' : ''}`}
                onClick={() => { setDarkMode(true); addToast('Dark mode coming soon!', 'info') }}
              >
                <span className="theme-icon">☾</span>
                <span>Dark Mode</span>
                {darkMode && <span className="theme-check">✓</span>}
              </button>
            </div>
            <p className="settings-note">Currently using system-default dark theme</p>
          </div>

          <div className="settings-card glass">
            <h3 className="settings-title">Storage</h3>
            <div className="storage-info">
              <div className="storage-row">
                <span className="detail-label">Tasks stored</span>
                <span className="detail-value">{tasks.length}</span>
              </div>
              <div className="storage-row">
                <span className="detail-label">Local storage</span>
                <span className="detail-value">Browser</span>
              </div>
            </div>
            <button
              className="btn btn-danger"
              style={{ width: '100%', justifyContent: 'center', marginTop: '14px' }}
              onClick={() => {
                if (window.confirm('Clear all your tasks? This cannot be undone.')) {
                  const all = JSON.parse(localStorage.getItem('taskflow_tasks') || '[]')
                  localStorage.setItem('taskflow_tasks', JSON.stringify(all.filter(t => t.userId !== user.id)))
                  addToast('All tasks cleared', 'success')
                  window.location.reload()
                }
              }}
            >
              ✗ Clear All Tasks
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
