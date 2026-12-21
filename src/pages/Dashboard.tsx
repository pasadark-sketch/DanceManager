import React, { useState, useEffect } from 'react';
import { fetchRecordsFromApi } from '../services/api';
import { Record } from '../mocks/recordsMock';

export const Dashboard = () => {
  const [records, setRecords] = useState<Record[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    fetchRecordsFromApi(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setRecords(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError('Не удалось загрузить данные с сервера');
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  if (isLoading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', fontSize: '18px', color: '#4f46e5', fontWeight: '500' }}>
      ⏳ Загрузка данных системы...
    </div>
  );

  if (error) return (
    <div style={{ padding: '20px', background: '#fee2e2', color: '#991b1b', borderRadius: '8px', border: '1px solid #fecaca' }}>
      ❌ Ошибка: {error}
    </div>
  );

  const paidCount = records.filter(r => r.paymentStatus).length;
  const pendingCount = records.length - paidCount;

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: '28px', color: '#f1f5f9' }}>Панель управления</h1>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: '15px' }}>Общая сводка по клиентам и асинхронным данным школы танцев.</p>
      </div>

      {/* Карточки статистики */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: '#1e293b', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #334155' }}>
          <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Всего заявок</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#f1f5f9' }}>{records.length}</div>
        </div>
        <div style={{ background: '#1e293b', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #334155' }}>
          <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Оплачено</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#16a34a' }}>{paidCount}</div>
        </div>
        <div style={{ background: '#1e293b', padding: '24px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #334155' }}>
          <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Ожидают оплаты</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#d97706' }}>{pendingCount}</div>
        </div>
      </div>

      {/* Таблица */}
      <div style={{ background: '#1e293b', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #334155', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', fontSize: '18px', fontWeight: 'bold', color: '#f1f5f9' }}>
          Последние заявки (API Fetch)
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <th style={{ padding: '16px 24px' }}>ФИО</th>
              <th style={{ padding: '16px 24px' }}>Телефон</th>
              <th style={{ padding: '16px 24px' }}>Курс</th>
              <th style={{ padding: '16px 24px' }}>Уровень</th>
              <th style={{ padding: '16px 24px' }}>Статус</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, index) => (
              <tr key={rec.id} style={{ borderBottom: index === records.length - 1 ? 'none' : '1px solid #e2e8f0', transition: 'background 0.2s' }}>
                <td style={{ padding: '16px 24px', fontWeight: '500', color: '#f1f5f9' }}>{rec.fio}</td>
                <td style={{ padding: '16px 24px', color: '#94a3b8' }}>{rec.phone}</td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ padding: '4px 10px', borderRadius: '20px', background: '#e0e7ff', color: '#3730a3', fontSize: '12px', fontWeight: '500' }}>
                    {rec.course}
                  </span>
                </td>
                <td style={{ padding: '16px 24px', color: '#475569' }}>{rec.level}</td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '500',
                    backgroundColor: rec.paymentStatus ? '#dcfce7' : '#fef3c7',
                    color: rec.paymentStatus ? '#166534' : '#92400e',
                  }}>
                    {rec.paymentStatus ? '✅ Оплачено' : '⏳ Ожидает'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
