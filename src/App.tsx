import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { RecordsList } from './pages/RecordsList';
import { RecordDetail } from './pages/RecordDetail';
import { RecordForm } from './pages/RecordForm';
import { Analytics } from './pages/Analytics';
import { Attendance } from './pages/Attendance';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='records' element={<RecordsList />} />
          <Route path='records/:id' element={<RecordDetail />} />
          <Route path='records/new' element={<RecordForm />} />
          <Route path='records/:id/edit' element={<RecordForm />} />
          <Route path='analytics' element={<Analytics />} />
          <Route path='attendance' element={<Attendance />} />
          <Route path='*' element={<h1>Страница не найдена. <a href='/'>На главную</a></h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
