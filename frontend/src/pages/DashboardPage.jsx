import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clickupApi } from '../api/clickupApi';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { Layers, ListTodo, CheckSquare, ArrowRight, Server, ShieldCheck, Activity } from 'lucide-react';

const DashboardPage = () => {
  const [teams, setTeams] = useState([]);
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');
    try {
      const teamsRes = await clickupApi.getTeams();
      const loadedTeams = teamsRes.data?.teams || [];
      setTeams(loadedTeams);

      if (loadedTeams.length > 0) {
        const teamId = loadedTeams[0].id;
        const spacesRes = await clickupApi.getSpaces(teamId);
        setSpaces(spacesRes.data?.spaces || []);
      }
    } catch (err) {
      setError(err.message || 'Failed to load ClickUp overview data.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader message="Fetching ClickUp Workspaces & Spaces..." />;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Admin Dashboard Overview
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage your ClickUp teams, spaces, lists, and tasks securely via backend proxy.
        </p>
      </div>

      {error && (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', padding: '1rem', borderRadius: 'var(--radius-md)', color: '#fca5a5', marginBottom: '1.5rem' }}>
          {error}
        </div>
      )}

      {/* Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>WORKSPACES</span>
            <Server size={20} color="var(--accent-purple)" />
          </div>
          <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>{teams.length}</div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--accent-cyan)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <Activity size={14} /> Active ClickUp API Proxy
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>AVAILABLE SPACES</span>
            <Layers size={20} color="var(--accent-indigo)" />
          </div>
          <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>{spaces.length}</div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Drill down to inspect lists
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>SECURITY STATUS</span>
            <ShieldCheck size={20} color="#22c55e" />
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#86efac' }}>Authenticated</div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            JWT Protected Routes
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>ClickUp Resource Hierarchy</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ padding: '0.625rem', borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.15)', color: 'var(--accent-purple)' }}>
                <Layers size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>Spaces</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              View and navigate through project spaces organized under your team workspace.
            </p>
          </div>
          <Button variant="primary" onClick={() => navigate('/spaces')} icon={ArrowRight}>
            Explore Spaces
          </Button>
        </div>

        <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ padding: '0.625rem', borderRadius: '10px', backgroundColor: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-indigo)' }}>
                <ListTodo size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>Lists</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Inspect task lists within your space and select target lists for CRUD actions.
            </p>
          </div>
          <Button variant="primary" onClick={() => navigate('/lists')} icon={ArrowRight}>
            View Lists
          </Button>
        </div>

        <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ padding: '0.625rem', borderRadius: '10px', backgroundColor: 'rgba(6, 182, 212, 0.15)', color: 'var(--accent-cyan)' }}>
                <CheckSquare size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>Task Management</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Perform full Create, Read, Update, and Delete operations on ClickUp tasks.
            </p>
          </div>
          <Button variant="primary" onClick={() => navigate('/tasks')} icon={ArrowRight}>
            Manage Tasks
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
