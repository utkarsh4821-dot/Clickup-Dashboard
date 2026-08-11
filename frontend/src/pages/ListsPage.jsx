import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { clickupApi } from '../api/clickupApi';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { ListTodo, CheckSquare, Layers } from 'lucide-react';

const ListsPage = () => {
  const [searchParams] = useSearchParams();
  const spaceIdParam = searchParams.get('spaceId');

  const [spaces, setSpaces] = useState([]);
  const [selectedSpace, setSelectedSpace] = useState('');
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchSpacesAndLists();
  }, [spaceIdParam]);

  const fetchSpacesAndLists = async () => {
    setLoading(true);
    setError('');

    try {
      const teamsRes = await clickupApi.getTeams();
      const loadedTeams = teamsRes.data?.teams || [];

      if (!loadedTeams.length) {
        setSpaces([]);
        setLists([]);
        setSelectedSpace('');
        return;
      }

      const spacesRes = await clickupApi.getSpaces(loadedTeams[0].id);
      const loadedSpaces = spacesRes.data?.spaces || [];
      setSpaces(loadedSpaces);

      const targetSpace = loadedSpaces.find((s) => String(s.id) === String(spaceIdParam))?.id || loadedSpaces[0]?.id || '';
      setSelectedSpace(targetSpace);

      if (targetSpace) {
        await fetchLists(targetSpace);
      } else {
        setLists([]);
      }
    } catch (err) {
      setError(err.message || 'Failed to load ClickUp spaces.');
      setLists([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchLists = async (spaceId) => {
    if (!spaceId) {
      setLists([]);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await clickupApi.getLists(spaceId);
      setLists(res.data?.lists || []);
    } catch (err) {
      setError(err.message || 'Failed to load ClickUp lists.');
      setLists([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSpaceChange = (e) => {
    const spaceId = e.target.value;
    setSelectedSpace(spaceId);
    fetchLists(spaceId);
    navigate(`/lists?spaceId=${spaceId}`);
  };

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            ClickUp Task Lists
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Select a space to explore its task lists.
          </p>
        </div>

        {spaces.length > 0 && (
          <div style={{ width: '220px' }}>
            <label className="form-label">Space</label>
            <select className="select-field" value={selectedSpace} onChange={handleSpaceChange}>
              {spaces.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <Loader message="Loading ClickUp Lists..." />
      ) : error ? (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', padding: '1rem', borderRadius: 'var(--radius-md)', color: '#fca5a5' }}>
          {error}
        </div>
      ) : lists.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          No task lists found in this space.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {lists.map((list) => (
            <div key={list.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{ padding: '0.625rem', borderRadius: '10px', backgroundColor: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-indigo)' }}>
                    <ListTodo size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{list.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>List ID: {list.id}</span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  {list.task_count !== undefined ? `${list.task_count} Tasks` : 'Active List'}
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate(`/tasks?listId=${list.id}`)}
                  icon={CheckSquare}
                >
                  Manage Tasks
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListsPage;
