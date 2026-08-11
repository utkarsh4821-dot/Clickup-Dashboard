import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clickupApi } from '../api/clickupApi';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { Layers, ListTodo, ArrowRight, FolderKanban } from 'lucide-react';

const SpacesPage = () => {
  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const res = await clickupApi.getTeams();
      const loaded = res.data?.teams || [];
      setTeams(loaded);
      if (loaded.length > 0) {
        setSelectedTeam(loaded[0].id);
        fetchSpaces(loaded[0].id);
      } else {
        setLoading(false);
      }
    } catch (err) {
      setError(err.message || 'Failed to load ClickUp workspaces.');
      setLoading(false);
    }
  };

  const fetchSpaces = async (teamId) => {
    setLoading(true);
    setError('');
    try {
      const res = await clickupApi.getSpaces(teamId);
      setSpaces(res.data?.spaces || []);
    } catch (err) {
      setError(err.message || 'Failed to load spaces for team.');
    } finally {
      setLoading(false);
    }
  };

  const handleTeamChange = (e) => {
    const teamId = e.target.value;
    setSelectedTeam(teamId);
    fetchSpaces(teamId);
  };

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            ClickUp Spaces
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Select a workspace team to view its spaces.
          </p>
        </div>

        {teams.length > 1 && (
          <div style={{ width: '220px' }}>
            <label className="form-label">Select Team</label>
            <select className="select-field" value={selectedTeam} onChange={handleTeamChange}>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <Loader message="Loading ClickUp Spaces..." />
      ) : error ? (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', padding: '1rem', borderRadius: 'var(--radius-md)', color: '#fca5a5' }}>
          {error}
        </div>
      ) : spaces.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          No spaces found in this team.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {spaces.map((space) => (
            <div key={space.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{ padding: '0.625rem', borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.15)', color: 'var(--accent-purple)' }}>
                    <FolderKanban size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{space.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {space.id}</span>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate(`/lists?spaceId=${space.id}`)}
                  icon={ListTodo}
                >
                  View Lists
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SpacesPage;
