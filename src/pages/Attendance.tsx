import React from 'react';

export const Attendance = () => {
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  return (
    <div style={{ padding: '20px' }}>
      <h1>Журнал посещаемости</h1>
      <table border={1} style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#f1f5f9' }}>
            <th>Ученик</th>
            {days.map(day => <th key={day}>{day}</th>)}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Иванов Иван</td>
            <td>✅</td><td>✅</td><td>❌</td><td>✅</td><td>✅</td><td>✅</td>
          </tr>
          <tr>
            <td>Петров Петр</td>
            <td>✅</td><td>❌</td><td>✅</td><td>✅</td><td>❌</td><td>✅</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
