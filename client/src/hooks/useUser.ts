import { useContext } from 'react';
import { UserContext } from '@/context/UserContext';

const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }

  return context;
};

export default useUser;

// 2. Нет дублирования
// Данные только в одном месте - в React Query
// Context просто предоставляет доступ

// 3. Сохраняются все преимущества React Query
// Все фишки работают из коробки:
// - Автоматический refetch при фокусе
// - Фоновое обновление
// - Кэширование
// - Retry логика
