import React from 'react';
import { Edit2, Trash2, Tag, Calendar, User } from 'lucide-react';
import Button from '../common/Button';

const TaskTable = ({ tasks, onEdit, onDelete }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p style={{ fontSize: '1rem' }}>No ClickUp tasks found in this list.</p>
      </div>
    );
  }

  const getStatusBadge = (statusObj) => {
    const statusStr = (typeof statusObj === 'string' ? statusObj : statusObj?.status || 'to do').toLowerCase();
    let badgeClass = 'badge-todo';
    if (statusStr.includes('progress') || statusStr.includes('doing')) badgeClass = 'badge-in-progress';
    if (statusStr.includes('complete') || statusStr.includes('done')) badgeClass = 'badge-complete';

    return <span className={`badge ${badgeClass}`}>{statusStr}</span>;
  };

  const getPriorityBadge = (priorityObj) => {
    const pStr = (typeof priorityObj === 'string' ? priorityObj : priorityObj?.priority || 'normal').toLowerCase();
    let badgeClass = 'badge-normal';
    if (pStr === 'urgent') badgeClass = 'badge-urgent';
    if (pStr === 'high') badgeClass = 'badge-high';

    return <span className={`badge ${badgeClass}`}>{pStr}</span>;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const d = new Date(Number(timestamp) || timestamp);
    return isNaN(d.getTime()) ? 'N/A' : d.toLocaleDateString();
  };

  return (
    <div className="glass-card" style={{ overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem 1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Task</th>
              <th style={{ padding: '1rem 1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</th>
              <th style={{ padding: '1rem 1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Priority</th>
              <th style={{ padding: '1rem 1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Tags</th>
              <th style={{ padding: '1rem 1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Created</th>
              <th style={{ padding: '1rem 1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr
                key={task.id}
                style={{
                  borderBottom: '1px solid var(--border-color)',
                  transition: 'background-color 0.15s ease',
                }}
              >
                <td style={{ padding: '1.25rem' }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {task.name}
                  </div>
                  {task.description && (
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', maxWdith: '400px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {task.description}
                    </div>
                  )}
                </td>
                <td style={{ padding: '1.25rem' }}>{getStatusBadge(task.status)}</td>
                <td style={{ padding: '1.25rem' }}>{getPriorityBadge(task.priority)}</td>
                <td style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
                    {task.tags && task.tags.length > 0 ? (
                      task.tags.map((t, idx) => (
                        <span key={idx} style={{ fontSize: '0.75rem', backgroundColor: 'rgba(255,255,255,0.06)', padding: '0.125rem 0.5rem', borderRadius: '4px', color: 'var(--text-secondary)' }}>
                          #{typeof t === 'string' ? t : t.name}
                        </span>
                      ))
                    ) : (
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>—</span>
                    )}
                  </div>
                </td>
                <td style={{ padding: '1.25rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <Calendar size={14} color="var(--text-muted)" />
                    {formatDate(task.date_created)}
                  </div>
                </td>
                <td style={{ padding: '1.25rem', textAlign: 'right' }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                    <Button variant="secondary" size="sm" onClick={() => onEdit(task)} icon={Edit2}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => onDelete(task)} icon={Trash2}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskTable;
