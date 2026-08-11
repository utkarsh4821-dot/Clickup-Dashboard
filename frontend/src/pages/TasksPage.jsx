import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { clickupApi } from '../api/clickupApi';
import TaskTable from '../components/tasks/TaskTable';
import TaskModal from '../components/tasks/TaskModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { Plus, Search, CheckSquare, RefreshCw } from 'lucide-react';

const TasksPage = () => {
  const [searchParams] = useSearchParams();
  const listIdParam = searchParams.get('listId');

  const [lists, setLists] = useState([]);
  const [selectedList, setSelectedList] = useState('');
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [notification, setNotification] = useState(null);

  // Modal & Confirm states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  useEffect(() => {
    fetchListsAndTasks();
  }, [listIdParam]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredTasks(tasks);
    } else {
      const q = searchQuery.toLowerCase();
      setFilteredTasks(
        tasks.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            (t.description && t.description.toLowerCase().includes(q))
        )
      );
    }
  }, [searchQuery, tasks]);

  const fetchListsAndTasks = async () => {
    setLoading(true);
    setError('');

    try {
      const teamsRes = await clickupApi.getTeams();
      const loadedTeams = teamsRes.data?.teams || [];

      if (!loadedTeams.length) {
        setLists([]);
        setTasks([]);
        setFilteredTasks([]);
        setSelectedList('');
        return;
      }

      const spacesRes = await clickupApi.getSpaces(loadedTeams[0].id);
      const loadedSpaces = spacesRes.data?.spaces || [];

      if (!loadedSpaces.length) {
        setLists([]);
        setTasks([]);
        setFilteredTasks([]);
        setSelectedList('');
        return;
      }

      const listsRes = await clickupApi.getLists(loadedSpaces[0].id);
      const loadedLists = listsRes.data?.lists || [];
      setLists(loadedLists);

      const targetList = loadedLists.find((l) => String(l.id) === String(listIdParam))?.id || loadedLists[0]?.id || '';
      setSelectedList(targetList);

      if (targetList) {
        await fetchTasks(targetList);
      } else {
        setTasks([]);
        setFilteredTasks([]);
      }
    } catch (err) {
      setError(err.message || 'Failed to load ClickUp data.');
      setTasks([]);
      setFilteredTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async (listId) => {
    if (!listId) {
      setTasks([]);
      setFilteredTasks([]);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await clickupApi.getTasks(listId);
      const loadedTasks = res.data?.tasks || [];
      setTasks(loadedTasks);
      setFilteredTasks(loadedTasks);
    } catch (err) {
      setError(err.message || 'Failed to load ClickUp tasks.');
      setTasks([]);
      setFilteredTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleListChange = (e) => {
    const listId = e.target.value;
    setSelectedList(listId);
    fetchTasks(listId);
  };

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Create or Update task handler
  const handleSaveTask = async (taskFormData) => {
    setActionLoading(true);
    try {
      if (editingTask) {
        // Update existing task
        await clickupApi.updateTask(editingTask.id, taskFormData);
        showNotification('Task updated successfully!');
      } else {
        // Create new task
        await clickupApi.createTask(selectedList, taskFormData);
        showNotification('New ClickUp task created successfully!');
      }
      setIsModalOpen(false);
      setEditingTask(null);
      fetchTasks(selectedList);
    } catch (err) {
      showNotification(err.message || 'Failed to save task', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  // Delete task handler
  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    setActionLoading(true);
    try {
      await clickupApi.deleteTask(deletingTask.id);
      showNotification('Task deleted successfully');
      setDeletingTask(null);
      fetchTasks(selectedList);
    } catch (err) {
      showNotification(err.message || 'Failed to delete task', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Toast Notification */}
      {notification && (
        <div
          style={{
            position: 'fixed',
            top: '80px',
            right: '24px',
            zIndex: 1100,
            backgroundColor: notification.type === 'error' ? '#ef4444' : '#22c55e',
            color: '#fff',
            padding: '0.875rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
            fontWeight: 600,
            fontSize: '0.875rem',
            animation: 'fadeIn 0.2s ease',
          }}
        >
          {notification.msg}
        </div>
      )}

      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <CheckSquare color="var(--accent-purple)" size={32} />
            Task Management Screen
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Perform Create, Read, Update, and Delete actions on ClickUp tasks.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          {lists.length > 0 && (
            <div style={{ minWidth: '180px' }}>
              <select className="select-field" value={selectedList} onChange={handleListChange}>
                {lists.map((l) => (
                  <option key={l.id} value={l.id}>
                    List: {l.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <Button variant="secondary" onClick={() => fetchTasks(selectedList)} icon={RefreshCw}>
            Refresh
          </Button>

          <Button
            variant="primary"
            onClick={() => {
              setEditingTask(null);
              setIsModalOpen(true);
            }}
            icon={Plus}
          >
            Create Task
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div style={{ marginBottom: '1.5rem', maxWidth: '400px' }}>
        <Input
          placeholder="Filter tasks by name or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {error && (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', padding: '1rem', borderRadius: 'var(--radius-md)', color: '#fca5a5', marginBottom: '1.5rem' }}>
          {error}
        </div>
      )}

      {/* Task Table */}
      {loading ? (
        <Loader message="Fetching tasks from ClickUp service..." />
      ) : (
        <TaskTable
          tasks={filteredTasks}
          onEdit={(task) => {
            setEditingTask(task);
            setIsModalOpen(true);
          }}
          onDelete={(task) => setDeletingTask(task)}
        />
      )}

      {/* Create / Edit Modal */}
      <TaskModal
        isOpen={isModalOpen}
        initialData={editingTask}
        onSubmit={handleSaveTask}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        loading={actionLoading}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deletingTask}
        title="Delete ClickUp Task"
        message={`Are you sure you want to permanently delete task "${deletingTask?.name}"?`}
        confirmText="Delete Task"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingTask(null)}
        loading={actionLoading}
      />
    </div>
  );
};

export default TasksPage;
