import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

export const Layout = () => {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    padding: '8px 16px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '14px',
    color: isActive ? '#ffffff' : '#475569',
    backgroundColor: isActive ? '#4f46e5' : 'transparent',
    transition: 'all 0.2s',
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f8fafc' }}>
      {/* Навигационная панель */}
      <header style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '0 32px',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '20px',
            boxShadow: '0 4px 10px rgba(79, 70, 229, 0.3)'
          }}>
            💃
          </div>
          <span style={{ fontSize: '20px', fontWeight: 'bold', background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            DanceManager Pro
          </span>
        </div>

        <nav style={{ display: 'flex', gap: '8px' }}>
          <NavLink to="/" style={linkStyle}>Главная</NavLink>
          <NavLink to="/records" style={linkStyle}>Заявки</NavLink>
          <NavLink to="/analytics" style={linkStyle}>Аналитика</NavLink>
          <NavLink to="/attendance" style={linkStyle}>Посещаемость</NavLink>
        </nav>
      </header>

      {/* Основной контент */}
      <main style={{ flex: 1, padding: '32px', maxWidth: '1280px', width: '100%', margin: '0 auto' }}>
        <Outlet />
      </main>

      {/* Футер */}
      <footer style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0', padding: '20px 32px', textAlign: 'center', color: '#64748b', fontSize: '13px' }}>
        DanceManager Pro • Разработал: Теплинский Данил Алексеевич (группа ВЕБ-51)
      </footer>
    </div>
  );
};
