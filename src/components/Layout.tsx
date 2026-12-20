import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

export const Layout = () => {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    marginRight: '15px',
    color: isActive ? 'red' : 'blue',
    fontWeight: isActive ? 'bold' : 'normal'
  });

  return (
    <div>
      <nav style={{ padding: '10px', borderBottom: '2px solid #333' }}>
        <NavLink to='/' style={linkStyle}>Главная</NavLink>
        <NavLink to='/records' style={linkStyle}>Список заявок</NavLink>
        <NavLink to='/analytics' style={linkStyle}>Аналитика</NavLink>
        <NavLink to='/attendance' style={linkStyle}>Посещаемость</NavLink>
      </nav>
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
};
