import React from 'react'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { useTask } from '../context/TaskContext'

const COLORS = ['#3b82f6', '#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#8b5cf6']

const tooltipStyle = {
  backgroundColor: 'rgba(7,20,40,0.95)',
  border: '1px solid rgba(59,130,246,0.2)',
  borderRadius: '10px',
  color: '#f0f6ff',
  fontSize: '13px',
  padding: '10px 14px',
}

export function DailyChart() {
  const { getDailyData } = useTask()
  const data = getDailyData()
  return (
    <div className="chart-card glass">
      <div className="chart-title">Daily Productivity</div>
      <div className="chart-subtitle">Tasks created vs completed — last 7 days</div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
          <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(59,130,246,0.05)' }} />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
          <Bar dataKey="created" fill="#3b82f6" radius={[4,4,0,0]} name="Created" />
          <Bar dataKey="completed" fill="#10b981" radius={[4,4,0,0]} name="Completed" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function WeeklyChart() {
  const { getWeeklyData } = useTask()
  const data = getWeeklyData()
  return (
    <div className="chart-card glass">
      <div className="chart-title">Weekly Productivity</div>
      <div className="chart-subtitle">Weekly completion rate — last 4 weeks</div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
          <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
          <Line type="monotone" dataKey="created" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} name="Created" />
          <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 4 }} name="Completed" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function MonthlyChart() {
  const { getMonthlyData } = useTask()
  const data = getMonthlyData()
  return (
    <div className="chart-card glass">
      <div className="chart-title">Monthly Overview</div>
      <div className="chart-subtitle">Monthly productivity — last 6 months</div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
          <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
          <Line type="monotone" dataKey="productivity" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} name="Productivity %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function CategoryPieChart() {
  const { getCategoryData } = useTask()
  const data = getCategoryData()

  if (!data.length) return (
    <div className="chart-card glass">
      <div className="chart-title">Tasks by Category</div>
      <div className="empty-state" style={{ padding: '40px 20px' }}>
        <div className="empty-icon">◑</div>
        <div className="empty-title">No tasks yet</div>
        <div className="empty-desc">Create tasks to see category breakdown</div>
      </div>
    </div>
  )

  return (
    <div className="chart-card glass">
      <div className="chart-title">Tasks by Category</div>
      <div className="chart-subtitle">Distribution across categories</div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" outerRadius={80} innerRadius={40} paddingAngle={4} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
