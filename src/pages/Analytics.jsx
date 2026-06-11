import React from 'react'
import { useTask } from '../context/TaskContext'
import { DailyChart, WeeklyChart, MonthlyChart, CategoryPieChart } from '../components/Charts'
import './Analytics.css'

export default function Analytics() {
  const { getStats, getDailyData, getWeeklyData, getMonthlyData, tasks } = useTask()
  const stats = getStats()
  const daily = getDailyData()
  const weekly = getWeeklyData()

  const todayData = daily[daily.length - 1] || {}
  const weekData = weekly[weekly.length - 1] || {}

  const metricCards = [
    { label: "Today's Rate", value: `${todayData.productivity || 0}%`, icon: '◷', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', gradient: 'linear-gradient(90deg,#3b82f6,#6366f1)' },
    { label: "This Week's Rate", value: `${weekData.productivity || 0}%`, icon: '◈', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', gradient: 'linear-gradient(90deg,#8b5cf6,#6366f1)' },
    { label: 'Overall Rate', value: `${stats.productivity}%`, icon: '↑', color: '#10b981', bg: 'rgba(16,185,129,0.1)', gradient: 'linear-gradient(90deg,#10b981,#0ea5e9)' },
    { label: 'Monthly Rate', value: `${stats.monthRate}%`, icon: '★', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', gradient: 'linear-gradient(90deg,#f59e0b,#f43f5e)' },
  ]

  return (
    <div className="page-content animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Track your productivity and performance over time</p>
        </div>
      </div>

      <div className="stats-grid">
        {metricCards.map((c, i) => (
          <div key={i} className="stat-card glass glass-hover" style={{ '--gradient-accent': c.gradient }}>
            <div className="stat-icon" style={{ background: c.bg, color: c.color }}>
              <span style={{ fontSize: 22 }}>{c.icon}</span>
            </div>
            <div className="stat-value" style={{ color: c.color }}>{c.value}</div>
            <div className="stat-label">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="analytics-charts-grid">
        <DailyChart />
        <WeeklyChart />
        <MonthlyChart />
        <CategoryPieChart />
      </div>

      <div className="analytics-table glass">
        <div className="section-header" style={{ marginBottom: 0, padding: '20px 24px 16px' }}>
          <h2 className="section-title">Task Breakdown</h2>
        </div>
        <div className="analytics-breakdown">
          {['work', 'personal', 'study', 'other'].map(cat => {
            const catTasks = tasks.filter(t => t.category === cat)
            const catDone = catTasks.filter(t => t.completed).length
            const pct = catTasks.length > 0 ? Math.round((catDone / catTasks.length) * 100) : 0
            const colors = { work: '#3b82f6', personal: '#8b5cf6', study: '#0ea5e9', other: '#64748b' }
            return (
              <div key={cat} className="breakdown-row">
                <div className="breakdown-label">
                  <span className={`badge badge-${cat}`}>{cat}</span>
                  <span className="breakdown-counts">{catDone}/{catTasks.length} tasks</span>
                </div>
                <div className="breakdown-bar-wrap">
                  <div className="breakdown-bar">
                    <div className="breakdown-fill" style={{ width: `${pct}%`, background: colors[cat] }} />
                  </div>
                  <span className="breakdown-pct" style={{ color: colors[cat] }}>{pct}%</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
