import React, { useState } from 'react';
import { recordsMock, Record } from '../mocks/recordsMock';

export const Records = () => {
  const [records] = useState<Record[]>(recordsMock);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavoriteIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: '28px', color: '#f1f5f9' }}>Список всех заявок</h1>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: '15px' }}>Управление заявками учеников и добавление в избранное без дублирования.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {records.map(rec => {
          const isFav = favoriteIds.includes(rec.id);
          return (
            <div key={rec.id} style={{ background: '#1e293b', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #334155', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0, fontSize: '18px', color: '#f1f5f9' }}>{rec.fio}</h3>
                  <button
                    onClick={() => toggleFavorite(rec.id)}
                    style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}
                    title={isFav ? 'В избранном' : 'Добавить в избранное'}
                  >
                    {isFav ? '❤️' : '🤍'}
                  </button>
                </div>
                <p style={{ margin: '4px 0', color: '#94a3b8', fontSize: '14px' }}>📞 {rec.phone}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                  <span style={{ padding: '4px 10px', borderRadius: '20px', background: '#e0e7ff', color: '#3730a3', fontSize: '12px', fontWeight: '500' }}>
                    {rec.course}
                  </span>
                  <span style={{ padding: '4px 10px', borderRadius: '20px', background: '#f1f5f9', color: '#475569', fontSize: '12px', fontWeight: '500' }}>
                    {rec.level}
                  </span>
                </div>
              </div>
              <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: rec.paymentStatus ? '#16a34a' : '#d97706', fontWeight: '500' }}>
                  {rec.paymentStatus ? '✅ Оплачено' : '⏳ Ожидает оплаты'}
                </span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>ID: {rec.id}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
