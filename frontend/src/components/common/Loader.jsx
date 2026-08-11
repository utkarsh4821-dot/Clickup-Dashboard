import React from 'react';

const Loader = ({ fullScreen = false, message = 'Loading ClickUp data...' }) => {
  if (fullScreen) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: 'var(--bg-dark)',
        gap: '1rem',
        color: 'var(--text-secondary)'
      }}>
        <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '3px' }} />
        <p style={{ fontSize: '0.9375rem', fontWeight: 500 }}>{message}</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem', gap: '0.75rem', color: 'var(--text-secondary)' }}>
      <div className="spinner" />
      <span style={{ fontSize: '0.875rem' }}>{message}</span>
    </div>
  );
};

export default Loader;
