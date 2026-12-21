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
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setError('Не удалось загрузить данные с сервера');
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort(); // Отмена запроса при размонтировании или повторном запросе
    };
  }, []);

  if (isLoading) return <div style={{ padding: '20px' }}>⏳ Загрузка данных с сервера (AbortController активен)...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>❌ Ошибка: {error}</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard (API + AbortController)</h1>
      <p>Запросы защищены от гонки данных при помощи AbortController.</p>
      
      <table border={1} style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th>ФИО</th>
            <th>Телефон</th>
            <th>Курс</th>
            <th>Уровень</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec) => (
            <tr key={rec.id}>
              <td>{rec.fio}</td>
              <td>{rec.phone}</td>
              <td>{rec.course}</td>
              <td>{rec.level}</td>
              <td>{rec.paymentStatus ? '✅ Оплачено' : '⏳ Ожидает'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
