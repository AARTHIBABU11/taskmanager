import React from 'react'
import { useTask } from '../context/TaskContext'

const CARD_CONFIGS = [
  {
    key: 'total', label: 'Total Tasks', icon: '◫', color: '#3b82f6',
    gradient: 'linear-gradient(90deg, #3b82f6, #6366f1)',
    bg: 'rgba(59,130,246,0.1)'
  },
  {
    key: 'completed', label: 'Completed', icon: '✓', color: '#10b981',
    gradient: 'linear-gradient(90deg, #10b981, #0ea5e9)',
    bg: 'rgba(16,185,129,0.1)'
  },
  {
    key: 'pending', label: 'Pending', icon: '◷', color: '#f59e0b',
    gradient: 'linear-gradient(90deg, #f59e0b, #f43f5e)',
    bg: 'rgba(245,158,11,0.1)'
  },
  {
    key: 'productivity', label: 'Productivity', icon: '↑', color: '#8b5cf6', suffix: '%',
    gradient: 'linear-gradient(90deg, #8b5cf6, #6366f1)',
    bg: 'rgba(139,92,246,0.1)'
  },
]

export default function DashboardCards() {
  const { getStats } = useTask()
  const stats = getStats()

  return (
    <div className="stats-grid">
      {CARD_CONFIGS.map(card => (
        <div key={card.key} className="stat-card glass glass-hover animate-fade" style={{ '--gradient-accent': card.gradient }}>
          <div className="stat-icon" style={{ background: card.bg, color: card.color }}>
            <span style={{ fontSize: 22 }}>{card.icon}</span>
          </div>
          <div className="stat-value" style={{ color: card.color }}>
            {stats[card.key]}{card.suffix || ''}
          </div>
          <div className="stat-label">{card.label}</div>
        </div>
      ))}
    </div>
  )
}

export function WorkStatsCards() {
  const { getStats } = useTask()
  const stats = getStats()

  const cards = [
    { label: "Today's Completed", value: stats.todayCompleted, icon: '★', color: '#10b981', gradient: 'linear-gradient(90deg,#10b981,#0ea5e9)', bg: 'rgba(16,185,129,0.1)' },
    { label: "Tomorrow's Planned", value: stats.tomorrowPlanned, icon: '◷', color: '#3b82f6', gradient: 'linear-gradient(90deg,#3b82f6,#6366f1)', bg: 'rgba(59,130,246,0.1)' },
    { label: 'Day After Planned', value: stats.dayAfterPlanned, icon: '▹', color: '#8b5cf6', gradient: 'linear-gradient(90deg,#8b5cf6,#6366f1)', bg: 'rgba(139,92,246,0.1)' },
    { label: 'Monthly Rate', value: `${stats.monthRate}%`, icon: '◈', color: '#f59e0b', gradient: 'linear-gradient(90deg,#f59e0b,#f43f5e)', bg: 'rgba(245,158,11,0.1)' },
  ]

  return (
    <div className="stats-grid">
      {cards.map((c, i) => (
        <div key={i} className="stat-card glass glass-hover" style={{ '--gradient-accent': c.gradient }}>
          <div className="stat-icon" style={{ background: c.bg, color: c.color }}>
            <span style={{ fontSize: 22 }}>{c.icon}</span>
          </div>
          <div className="stat-value" style={{ color: c.color }}>{c.value}</div>
          <div className="stat-label">{c.label}</div>
        </div>
      ))}
    </div>
  )
}
