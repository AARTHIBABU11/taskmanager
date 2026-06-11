import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTask } from '../context/TaskContext'
import { useToast } from '../components/Toast'
import TaskCard from '../components/TaskCard'
import './Tasks.css'

const FILTERS = [
  { key: 'all', label: 'All Tasks' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
  { key: 'high', label: 'High Priority' },
]

const EMPTY_TASK = { title: '', description: '', dueDate: '', priority: 'medium', category: 'work' }

export default function Tasks() {
  const { tasks, addTask, updateTask } = useTask()
  const { addToast } = useToast()
  const location = useLocation()

  const qp = new URLSearchParams(location.search)
  const [filter, setFilter] = useState(qp.get('filter') || 'all')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [form, setForm] = useState(EMPTY_TASK)
  const [errors, setErrors] = useState({})
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || '',
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : '',
        priority: editingTask.priority,
        category: editingTask.category,
      })
    } else {
      setForm(EMPTY_TASK)
    }
    setErrors({})
  }, [editingTask, modalOpen])

  const openCreate = () => { setEditingTask(null); setModalOpen(true) }
  const openEdit = (task) => { setEditingTask(task); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditingTask(null) }

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Task name is required'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }

    if (editingTask) {
      updateTask(editingTask.id, form)
      addToast('Task updated successfully', 'success')
    } else {
      addTask(form)
      addToast('Task created successfully', 'success')
    }
    closeModal()
  }

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })) }

  // Filter & sort
  let filtered = tasks
  if (filter === 'pending') filtered = filtered.filter(t => !t.completed)
  if (filter === 'completed') filtered = filtered.filter(t => t.completed)
  if (filter === 'high') filtered = filtered.filter(t => t.priority === 'high')
  if (search.trim()) {
    const q = search.toLowerCase()
    filtered = filtered.filter(t =>
      t.title.toLowerCase().includes(q) ||
      (t.description || '').toLowerCase().includes(q)
    )
  }

  if (sortBy === 'newest') filtered = [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  if (sortBy === 'oldest') filtered = [...filtered].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
  if (sortBy === 'priority') {
    const order = { high: 0, medium: 1, low: 2 }
    filtered = [...filtered].sort((a, b) => order[a.priority] - order[b.priority])
  }
  if (sortBy === 'due') filtered = [...filtered].sort((a, b) => {
    if (!a.dueDate) return 1
    if (!b.dueDate) return -1
    return new Date(a.dueDate) - new Date(b.dueDate)
  })

  const counts = {
    all: tasks.length,
    pending: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
    high: tasks.filter(t => t.priority === 'high' && !t.completed).length,
  }

  return (
    <div className="page-content animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">{tasks.length} total · {counts.pending} pending</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>+ Create Task</button>
      </div>

      <div className="tasks-toolbar glass">
        <div className="filter-tabs">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`filter-tab ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
              <span className="filter-count">{counts[f.key]}</span>
            </button>
          ))}
        </div>
        <div className="tasks-controls">
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select className="form-input sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="priority">By priority</option>
            <option value="due">By due date</option>
          </select>
        </div>
      </div>

      <div className="tasks-list">
        {filtered.length === 0 ? (
          <div className="glass" style={{ borderRadius: 'var(--radius-lg)' }}>
            <div className="empty-state">
              <div className="empty-icon">{search ? '⊘' : '◫'}</div>
              <div className="empty-title">{search ? 'No results found' : 'No tasks here'}</div>
              <div className="empty-desc">
                {search ? `No tasks match "${search}"` : filter === 'all' ? 'Create your first task to get started' : `No ${filter} tasks`}
              </div>
            </div>
          </div>
        ) : (
          <div className="task-cards-container glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            {filtered.map(t => <TaskCard key={t.id} task={t} onEdit={openEdit} />)}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className="modal">
            <div className="modal-header">
              <h2 className="modal-title">{editingTask ? 'Edit Task' : 'Create Task'}</h2>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">Task Name *</label>
                <input
                  type="text"
                  className={`form-input ${errors.title ? 'input-error' : ''}`}
                  placeholder="What needs to be done?"
                  value={form.title}
                  onChange={e => set('title', e.target.value)}
                  autoFocus
                />
                {errors.title && <span className="form-error">{errors.title}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  placeholder="Add details, notes, or context..."
                  rows={3}
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select className="form-input" value={form.priority} onChange={e => set('priority', e.target.value)}>
                    <option value="high">🔴 High</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="low">🟢 Low</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-input" value={form.category} onChange={e => set('category', e.target.value)}>
                    <option value="work">💼 Work</option>
                    <option value="personal">🏠 Personal</option>
                    <option value="study">📚 Study</option>
                    <option value="other">◉ Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={form.dueDate}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={e => set('dueDate', e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingTask ? 'Save Changes' : 'Create Task'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
