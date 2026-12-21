import { Record } from '../mocks/recordsMock';

export const fetchRecordsFromApi = async (signal?: AbortSignal): Promise<Record[]> => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users', { signal });
    if (!response.ok) {
      throw new Error('Ошибка сервера при загрузке данных');
    }
    const data = await response.json();
    
    return data.map((user: any, index: number) => ({
      id: user.id.toString(),
      fio: user.name,
      phone: user.phone,
      course: index % 2 === 0 ? 'Hip-Hop' : 'Contemporary',
      level: index % 3 === 0 ? 'Pro' : 'Beginner',
      paymentStatus: index % 2 === 0
    }));
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.log('Запрос был отменен (AbortController)');
      throw error;
    }
    console.error('API Error:', error);
    return [
      { id: '1', fio: 'Иванов Иван (fallback)', phone: '+79990001122', course: 'Hip-Hop', level: 'Beginner', paymentStatus: true }
    ];
  }
};
