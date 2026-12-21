import React from 'react';

export const Analytics = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Аналитика школы танцев</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', background: '#f8fafc' }}>
          <h3>Популярные курсы</h3>
          <ul>
            <li>Hip-Hop: 45%</li>
            <li>Contemporary: 30%</li>
            <li>Breakdance: 25%</li>
          </ul>
        </div>
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', background: '#f8fafc' }}>
          <h3>Выручка за месяц</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#16a34a' }}>125 000 ₽</p>
          <p style={{ color: '#64748b' }}>+12% к прошлому месяцу</p>
        </div>
      </div>
    </div>
  );
};
