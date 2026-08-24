import React from 'react';
import { Link } from 'react-router-dom';

export default function TaskTable({ tasks, onDelete, onToggleStatus }) {
  if (tasks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
        No tasks found matching your criteria.
      </div>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          <th>Priority</th>
          <th>Status</th>
          <th>Due Date</th>
          <th style={{ textAlign: 'right' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task.id}>
            <td style={{ fontWeight: '600' }}>{task.title}</td>
            <td style={{ color: 'var(--text-muted)' }}>{task.description}</td>
            <td>
              <span style={{
                padding: '0.25rem 0.6rem',
                borderRadius: '4px',
                fontSize: '0.75rem',
                fontWeight: '600',
                background: task.priority === 'High' ? 'rgba(239, 68, 68, 0.15)' : task.priority === 'Medium' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                color: task.priority === 'High' ? 'var(--danger)' : task.priority === 'Medium' ? 'var(--warning)' : 'var(--success)',
                border: `1px solid ${task.priority === 'High' ? 'var(--danger)' : task.priority === 'Medium' ? 'var(--warning)' : 'var(--success)'}`
              }}>
                {task.priority}
              </span>
            </td>
            <td>
              <button 
                onClick={() => onToggleStatus(task.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: task.status === 'Completed' ? 'var(--success)' : 'var(--text-muted)',
                  fontWeight: '500'
                }}
              >
                {task.status === 'Completed' ? '✅ Completed' : task.status === 'In Progress' ? '⏳ In Progress' : '📌 To Do'}
              </button>
            </td>
            <td style={{ color: 'var(--text-muted)' }}>{task.dueDate}</td>
            <td style={{ textAlign: 'right' }}>
              <Link to={`/edit/${task.id}`} className="btn" style={{ padding: '0.3rem 0.6rem', marginRight: '0.5rem', textDecoration: 'none', background: 'rgba(255,255,255,0.05)', color: 'var(--text-main)' }}>
                ✏️ Edit
              </Link>
              <button onClick={() => onDelete(task.id)} className="btn" style={{ padding: '0.3rem 0.6rem', background: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)', border: 'none' }}>
                🗑️ Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}