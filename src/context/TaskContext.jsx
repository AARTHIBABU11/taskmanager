import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'

const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [darkMode, setDarkMode] = useState(false)

  const loadTasks = useCallback(() => {
    if (!user) return
    const all = JSON.parse(localStorage.getItem('taskflow_tasks') || '[]')
    setTasks(all.filter(t => t.userId === user.id))
  }, [user])

  useEffect(() => { loadTasks() }, [loadTasks])

  const saveTasks = (updated) => {
    const all = JSON.parse(localStorage.getItem('taskflow_tasks') || '[]')
    const others = all.filter(t => t.userId !== user.id)
    localStorage.setItem('taskflow_tasks', JSON.stringify([...others, ...updated]))
    setTasks(updated)
  }

  const addTask = (taskData) => {
    const task = {
      id: Date.now().toString(),
      userId: user.id,
      completed: false,
      createdAt: new Date().toISOString(),
      ...taskData
    }
    saveTasks([...tasks, task])
    return task
  }

  const updateTask = (id, updates) => {
    const updated = tasks.map(t => t.id === id ? { ...t, ...updates } : t)
    saveTasks(updated)
  }

  const deleteTask = (id) => {
    saveTasks(tasks.filter(t => t.id !== id))
  }

  const toggleTask = (id) => {
    updateTask(id, { completed: !tasks.find(t => t.id === id)?.completed, completedAt: new Date().toISOString() })
  }

  // Stats helpers
  const getStats = () => {
    const total = tasks.length
    const completed = tasks.filter(t => t.completed).length
    const pending = total - completed
    const productivity = total > 0 ? Math.round((completed / total) * 100) : 0

    const today = new Date().toDateString()
    const tomorrow = new Date(Date.now() + 86400000).toDateString()
    const dayAfter = new Date(Date.now() + 172800000).toDateString()

    const todayCompleted = tasks.filter(t => t.completed && new Date(t.completedAt).toDateString() === today).length
    const tomorrowPlanned = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate).toDateString() === tomorrow).length
    const dayAfterPlanned = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate).toDateString() === dayAfter).length

    // Monthly
    const now = new Date()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const monthTasks = tasks.filter(t => new Date(t.createdAt) >= monthStart)
    const monthCompleted = monthTasks.filter(t => t.completed).length
    const monthRate = monthTasks.length > 0 ? Math.round((monthCompleted / monthTasks.length) * 100) : 0

    return { total, completed, pending, productivity, todayCompleted, tomorrowPlanned, dayAfterPlanned, monthRate }
  }

  const getDailyData = () => {
    const days = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000)
      const dateStr = d.toDateString()
      const label = d.toLocaleDateString('en', { weekday: 'short' })
      const created = tasks.filter(t => new Date(t.createdAt).toDateString() === dateStr).length
      const completed = tasks.filter(t => t.completed && new Date(t.completedAt).toDateString() === dateStr).length
      days.push({ label, created, completed, productivity: created > 0 ? Math.round((completed / created) * 100) : 0 })
    }
    return days
  }

  const getWeeklyData = () => {
    const weeks = []
    for (let i = 3; i >= 0; i--) {
      const start = new Date(Date.now() - (i + 1) * 7 * 86400000)
      const end = new Date(Date.now() - i * 7 * 86400000)
      const label = `W${4 - i}`
      const created = tasks.filter(t => { const d = new Date(t.createdAt); return d >= start && d < end }).length
      const completed = tasks.filter(t => { const d = new Date(t.createdAt); return t.completed && d >= start && d < end }).length
      weeks.push({ label, created, completed, productivity: created > 0 ? Math.round((completed / created) * 100) : 0 })
    }
    return weeks
  }

  const getMonthlyData = () => {
    const months = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date()
      d.setMonth(d.getMonth() - i)
      const y = d.getFullYear()
      const m = d.getMonth()
      const label = d.toLocaleDateString('en', { month: 'short' })
      const created = tasks.filter(t => { const td = new Date(t.createdAt); return td.getFullYear() === y && td.getMonth() === m }).length
      const completed = tasks.filter(t => { const td = new Date(t.createdAt); return t.completed && td.getFullYear() === y && td.getMonth() === m }).length
      months.push({ label, created, completed, productivity: created > 0 ? Math.round((completed / created) * 100) : 0 })
    }
    return months
  }

  const getCategoryData = () => {
    const cats = ['work', 'personal', 'study', 'other']
    return cats.map(cat => ({
      name: cat.charAt(0).toUpperCase() + cat.slice(1),
      value: tasks.filter(t => t.category === cat).length
    })).filter(c => c.value > 0)
  }

  return (
    <TaskContext.Provider value={{
      tasks, addTask, updateTask, deleteTask, toggleTask,
      getStats, getDailyData, getWeeklyData, getMonthlyData, getCategoryData,
      darkMode, setDarkMode, loadTasks
    }}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTask = () => useContext(TaskContext)
