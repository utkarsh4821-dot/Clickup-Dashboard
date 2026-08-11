import React from 'react';
import TaskForm from './TaskForm';
import { X, CheckSquare } from 'lucide-react';

const TaskModal = ({ isOpen, initialData, onSubmit, onClose, loading }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ padding: '0.5rem', borderRadius: '8px', backgroundColor: 'rgba(124, 58, 237, 0.15)', color: 'var(--accent-purple)' }}>
              <CheckSquare size={20} />
            </div>
            <h3 style={{ margin: 0, fontSize: '1.25rem' }}>
              {initialData ? 'Edit ClickUp Task' : 'Create New ClickUp Task'}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <TaskForm
          initialData={initialData}
          onSubmit={onSubmit}
          onCancel={onClose}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default TaskModal;
