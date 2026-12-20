import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<h1>Dashboard</h1>} />
        <Route path='/records' element={<h1>Список заявок</h1>} />
        <Route path='/records/:id' element={<h1>Детальная</h1>} />
        <Route path='/records/new' element={<h1>Создание</h1>} />
        <Route path='/records/:id/edit' element={<h1>Редактирование</h1>} />
        <Route path='/analytics' element={<h1>Аналитика</h1>} />
        <Route path='/attendance' element={<h1>Посещаемость</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
