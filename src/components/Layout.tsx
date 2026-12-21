import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

export const Layout = () => {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    padding: '10px 20px',
    borderRadius: '12px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '14px',
    color: isActive ? '#fff' : '#64748b',
    background: isActive ? 'linear-gradient(135deg, #6366f1, #a855f7)' : 'transparent',
    transition: 'all 0.3s ease',
    boxShadow: isActive ? '0 4px 12px rgba(99, 102, 241, 0.3)' : 'none'
  });

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <header style={{ 
        padding: '20px 40px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        background: '#fff',
        borderBottom: '1px solid #1e293b'
      }}>
        <h2 style={{ margin: 0, fontSize: '24px', letterSpacing: '-0.5px' }}>✨ DanceManager <span style={{ color: '#6366f1' }}>Pro</span></h2>
        <nav style={{ display: 'flex', gap: '10px' }}>
          <NavLink to="/" style={linkStyle}>Главная</NavLink>
          <NavLink to="/records" style={linkStyle}>Заявки</NavLink>
          <NavLink to="/analytics" style={linkStyle}>Аналитика</NavLink>
          <NavLink to="/attendance" style={linkStyle}>Посещаемость</NavLink>
        </nav>
      </header>
      <main style={{ padding: '40px', maxWidth: '1400px', margin: '0 auto' }}>
        <Outlet />
      </main>
    </div>
  );
};
