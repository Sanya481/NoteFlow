import { useQuery } from '@tanstack/react-query';
import React, { createContext } from 'react';
import type { UserData } from '@/api/Types';
import { fetchMe } from '@/api/User';

// Интерфейс только внутри файла
interface UserContextValue {
  user: UserData | null;
  isLoading: boolean;
}

// Создаем контекст
const UserContext = createContext<UserContextValue | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { data: user, isLoading } = useQuery({
    queryKey: ['users', 'me'], // Ключ для кеширования
    queryFn: fetchMe, // Функция запроса
    retry: false, // Не повторять при ошибках
  });

  // Мемоизируем значение контекста
  const value = React.useMemo(() => {
    // console.log('New value in UserProvider', { user, isLoading });
    return { user: user || null, isLoading };
  }, [user, isLoading]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// Экспортируем контекст отдельно
export { UserContext };
