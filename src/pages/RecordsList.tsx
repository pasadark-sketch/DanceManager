import React, { useState, useEffect } from 'react';
import { getRecordsMock, Record } from '../mocks/recordsMock';

export const RecordsList = () => {
  const [records, setRecords] = useState<Record[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getRecordsMock().then((data) => {
      setRecords(data);
      setIsLoading(false);
    });
  }, []);

  // Логика добавления в избранное БЕЗ ПОВТОРОВ (как на лекции 4)
  const addFavorite = (id: string) => {
    setFavoriteIds(prev => 
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  if (isLoading) return <div>Загрузка...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Список заявок</h1>
      <p>Избранных записей: {favoriteIds.length}</p>
      
      <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ФИО</th>
            <th>Курс</th>
            <th>Избранное</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec) => (
            <tr key={rec.id}>
              <td>{rec.fio}</td>
              <td>{rec.course}</td>
              <td>
                <button onClick={() => addFavorite(rec.id)}>
                  {favoriteIds.includes(rec.id) ? '✅ В избранном' : 'Добавить в избранное'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
