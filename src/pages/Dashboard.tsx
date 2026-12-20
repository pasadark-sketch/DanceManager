import { useState, useEffect } from 'react';
import { getRecordsMock, Record } from '../mocks/recordsMock';

export const Dashboard = () => {
  const [records, setRecords] = useState<Record[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getRecordsMock().then((data) => {
      setRecords(data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) return <div>Загрузка...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>DanceManager Pro</h1>
      <p>Система управления записями школы танцев</p>
      
      <h2>Активные записи</h2>
      <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ФИО</th>
            <th>Курс</th>
            <th>Уровень</th>
            <th>Статус оплаты</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec) => (
            <tr key={rec.id}>
              <td>{rec.fio}</td>
              <td>{rec.course}</td>
              <td>{rec.level}</td>
              <td>{rec.paymentStatus ? 'Оплачено' : 'Ожидает'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
