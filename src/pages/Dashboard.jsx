import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTask } from '../context/TaskContext'
import DashboardCards, { WorkStatsCards } from '../components/DashboardCards'
import { DailyChart, WeeklyChart } from '../components/Charts'
import TaskCard from '../components/TaskCard'
import './Dashboard.css'

export default function Dashboard() {
  const { user } = useAuth()
  const { tasks, getStats } = useTask()
  const stats = getStats()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  const recent = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4)
  const highPriority = tasks.filter(t => !t.completed && t.priority === 'high').slice(0, 3)

  return (
    <div className="page-content animate-fade">
      <div className="dashboard-welcome glass">
        <div className="welcome-text">
          <div className="welcome-greeting">{greeting},</div>
          <h1 className="welcome-name">{user?.name} 👋</h1>
          <p className="welcome-sub">
            You have <strong>{stats.pending}</strong> pending tasks.
            {stats.productivity > 0 && <> Your productivity is <strong style={{ color: stats.productivity >= 70 ? '#10b981' : stats.productivity >= 40 ? '#f59e0b' : '#f43f5e' }}>{stats.productivity}%</strong> this week.</>}
          </p>
        </div>
        <div className="welcome-actions">
          <Link to="/tasks" className="btn btn-primary">+ New Task</Link>
          <Link to="/analytics" className="btn btn-secondary">View Analytics</Link>
        </div>
      </div>

      <DashboardCards />

      <div className="section-header">
        <h2 className="section-title">Today's Work Stats</h2>
      </div>
      <WorkStatsCards />

      <div className="dashboard-charts">
        <div className="charts-col">
          <DailyChart />
        </div>
        <div className="charts-col">
          <WeeklyChart />
        </div>
      </div>

      <div className="dashboard-bottom">
        <div className="dashboard-recent">
          <div className="section-header">
            <h2 className="section-title">Recent Tasks</h2>
            <Link to="/tasks" className="section-link">View all →</Link>
          </div>
          {recent.length === 0 ? (
            <div className="glass" style={{ borderRadius: 'var(--radius-lg)' }}>
              <div className="empty-state">
                <div className="empty-icon">◫</div>
                <div className="empty-title">No tasks yet</div>
                <div className="empty-desc">Create your first task to get started with TaskFlow</div>
              </div>
            </div>
          ) : (
            <div className="task-list glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
              {recent.map(t => <TaskCard key={t.id} task={t} onEdit={() => {}} />)}
            </div>
          )}
        </div>

        {highPriority.length > 0 && (
          <div className="dashboard-priority">
            <div className="section-header">
              <h2 className="section-title">High Priority</h2>
              <Link to="/tasks?filter=high" className="section-link">View all →</Link>
            </div>
            <div className="task-list glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
              {highPriority.map(t => <TaskCard key={t.id} task={t} onEdit={() => {}} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
