export interface Record {
  id: string;
  fio: string;
  phone: string;
  course: string;
  level: string;
  paymentStatus: boolean;
}

export const getRecordsMock = (): Promise<Record[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', fio: 'Иванов Иван', phone: '+79990001122', course: 'Hip-Hop', level: 'Beginner', paymentStatus: true },
        { id: '2', fio: 'Петрова Анна', phone: '+79993334455', course: 'Contemporary', level: 'Pro', paymentStatus: false },
        { id: '3', fio: 'Сидоров Алексей', phone: '+79995556677', course: 'Breaking', level: 'Intermediate', paymentStatus: true },
      ]);
    }, 1500); // Имитация задержки сети
  });
};
