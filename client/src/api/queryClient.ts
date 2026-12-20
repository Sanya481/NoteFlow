import { QueryClient } from '@tanstack/react-query';

// Создаём экземпляр QueryClient
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // не обновлять данные при фокусе окна
      refetchOnMount: false, // не обновлять при монтировании компонента
      refetchOnReconnect: false, // не обновлять при восстановлении соединения
      staleTime: 5 * 60 * 1000, // данные считаются свежими 5 минут
      gcTime: 10 * 60 * 1000, // время жизни в кеше (10 минут)
      retry: false, // не повторять запросы при ошибках
      // Важно для предотвращения лишних запросов в StrictMode
      networkMode: 'online', // только при наличии интернета
    },
  },
});
