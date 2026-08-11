import React, { useState, useEffect } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';

const TaskForm = ({ initialData, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'to do',
    priority: 'normal',
    tags: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        status: typeof initialData.status === 'string' ? initialData.status : initialData.status?.status || 'to do',
        priority: typeof initialData.priority === 'string' ? initialData.priority : initialData.priority?.priority || 'normal',
        tags: initialData.tags ? initialData.tags.map(t => typeof t === 'string' ? t : t.name).join(', ') : '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tagArray = formData.tags
      ? formData.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    onSubmit({
      ...formData,
      tags: tagArray,
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Input
        label="Task Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g. Implement ClickUp Integration"
        required
      />

      <Input
        label="Description"
        type="textarea"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Enter detailed task description..."
        rows={3}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="select-field"
          >
            <option value="to do">To Do</option>
            <option value="in progress">In Progress</option>
            <option value="complete">Complete</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="select-field"
          >
            <option value="low">Low</option>
            <option value="normal">Normal</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </div>

      <Input
        label="Tags (comma separated)"
        name="tags"
        value={formData.tags}
        onChange={handleChange}
        placeholder="backend, api, high-priority"
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={loading}>
          {initialData ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
