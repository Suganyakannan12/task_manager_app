import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from '../hooks/useForm';

export default function TaskFormPage({ tasks, onSaveTask }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const existingTask = tasks.find((t) => String(t.id) === String(id));
  
  const initialValues = existingTask || {
    id: Date.now().toString(),
    title: '',
    description: '',
    priority: 'Medium',
    status: 'To Do',
    dueDate: new Date().toISOString().split('T')[0]
  };

  const validate = (values) => {
    const errors = {};
    if (!values.title.trim()) errors.title = 'Task title is required';
    if (!values.dueDate) errors.dueDate = 'Due date is required';
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm(initialValues, validate);

  const onSubmit = (formData) => {
    onSaveTask(formData);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '1.5rem', background: 'var(--card-bg)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}>
      <h2 style={{ marginTop: 0 }}>{existingTask ? '✏️ Edit Task' : '➕ Add New Task'}</h2>
      
      <form onSubmit={(e) => handleSubmit(e, onSubmit)}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Title</label>
          <input 
            type="text" 
            name="title" 
            value={values.title} 
            onChange={handleChange} 
            placeholder="e.g. Build API Endpoints"
          />
          {errors.title && <span style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>{errors.title}</span>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Description</label>
          <textarea 
            name="description" 
            rows="3" 
            value={values.description} 
            onChange={handleChange} 
            placeholder="Provide task details..."
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Priority</label>
            <select name="priority" value={values.priority} onChange={handleChange}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Status</label>
            <select name="status" value={values.status} onChange={handleChange}>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Due Date</label>
          <input 
            type="date" 
            name="dueDate" 
            value={values.dueDate} 
            onChange={handleChange} 
          />
          {errors.dueDate && <span style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>{errors.dueDate}</span>}
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <Link to="/" className="btn" style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-main)', textDecoration: 'none' }}>
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary">
            {existingTask ? 'Update Task' : 'Save Task'}
          </button>
        </div>
      </form>
    </div>
  );
}