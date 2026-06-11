import React, { useState } from 'react'
import { useTask } from '../context/TaskContext'
import './TaskCard.css'

export default function TaskCard({ task, onEdit }) {
  const { toggleTask, deleteTask } = useTask()
  const [confirming, setConfirming] = useState(false)

  const isOverdue = !task.completed && task.dueDate && new Date(task.dueDate) < new Date()
  const dueLabel = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : null

  const handleDelete = () => {
    if (confirming) deleteTask(task.id)
    else {
      setConfirming(true)
      setTimeout(() => setConfirming(false), 2500)
    }
  }

  return (
    <div className={`task-card glass ${task.completed ? 'task-done' : ''} ${isOverdue ? 'task-overdue' : ''}`}>
      <div className="task-card-left">
        <button
          className={`task-check ${task.completed ? 'checked' : ''}`}
          onClick={() => toggleTask(task.id)}
          title={task.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {task.completed && <span>✓</span>}
        </button>
      </div>
      <div className="task-card-body">
        <div className="task-top">
          <span className={`task-title ${task.completed ? 'strikethrough' : ''}`}>{task.title}</span>
          <div className="task-badges">
            <span className={`badge badge-${task.priority}`}>{task.priority}</span>
            <span className={`badge badge-${task.category}`}>{task.category}</span>
          </div>
        </div>
        {task.description && (
          <div className="task-desc">{task.description}</div>
        )}
        <div className="task-meta">
          {dueLabel && (
            <span className={`task-due ${isOverdue ? 'overdue' : ''}`}>
              <span>◷</span> {isOverdue ? 'Overdue: ' : ''}{dueLabel}
            </span>
          )}
          <span className="task-created">
            Created {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
      <div className="task-card-actions">
        <button className="task-action-btn edit-btn" onClick={() => onEdit(task)} title="Edit task">✎</button>
        <button
          className={`task-action-btn delete-btn ${confirming ? 'confirming' : ''}`}
          onClick={handleDelete}
          title={confirming ? 'Click again to confirm' : 'Delete task'}
        >
          {confirming ? '!' : '×'}
        </button>
      </div>
    </div>
  )
}
