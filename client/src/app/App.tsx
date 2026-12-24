import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastsContainer } from '@/components/ToastsContainer';
import { AuthForm } from '../components/AuthForm';
import { HomePage } from '../components/HomePage';
import { Loader } from '../components/Loader';
import Welcome from '../components/Welcome/Welcome';
// import { useQuery } from '@tanstack/react-query'
// import { fetchMe } from './api/User'
import useUser from '../hooks/useUser';
import NotesApp from '../projects/NotesApp';
import styles from './styles.module.scss';

const App = () => {
  // console.log('🔍 App component rendered')

  const { user, isLoading } = useUser();

  // const { data: user, isLoading } = useQuery({
  //   queryKey: ['users', 'me'], // Уникальный ключ для кэширования
  //   queryFn: fetchMe,  // Функция для получения данных пользователя
  //   staleTime: Infinity,  // Данные никогда не устаревают
  //   retry: false,   // Не повторять запрос при ошибках
  // })

  // React Router монтирует компонент App
  // useQuery видит: "О! Кто-то сказал, что данные ['users', 'me'] устарели!"
  // Автоматически вызывает fetchMe()

  // console.log('🔍 App user:', user)
  // console.log('🔍 App user type:', typeof user)
  // console.log('🔍 App user value:', user ? 'truthy' : 'falsy')
  // console.log('🔍 App loading:', isLoading)
  // console.log('🔍 App error:', error)

  // console.log('🔍 App render - user:', user, 'isLoading:', isLoading)

  // Ждем завершения запроса
  if (isLoading)
    return (
      <div className={styles.loaderWrapper}>
        <Loader />
      </div>
    );

  return (
    <BrowserRouter>
      <div className={styles.app}>
        <Routes>
          <Route
            path="/register"
            element={user ? <Navigate to="/" replace /> : <AuthForm />}
          />
          <Route
            path="/"
            element={user ? <HomePage /> : <Navigate to="/register" replace />}
          >
            <Route index element={<Welcome />} />
            <Route path="notes" element={<NotesApp />} />
          </Route>
          <Route
            path="*"
            element={<Navigate to={user ? '/' : '/register'} replace />}
          />
        </Routes>
      </div>
      <ToastsContainer />
    </BrowserRouter>
  );
};

export default App;

/*
🎯 Что такое queryKey и зачем он нужен?
queryKey - это уникальный идентификатор запроса. React Query использует его для:

Кеширования данных - сохраняет данные по этому ключу
Синхронизации состояния - находит нужный запрос для обновления
Инвалидации - понимает, какой запрос нужно перезагрузить


Это просто массив, который описывает запрос
queryKey: ['users', 'me']
              ↑      ↑
      коллекция     конкретный элемент

🔑 Придумываем ли мы ключи сами?
Да! Но по определенным правилам:

Правила создания queryKey:
Уникальность - каждый уникальный запрос должен иметь уникальный ключ
Структура - массив, где первый элемент общая группа, остальные - уточнения
Консистентность - одинаковые запросы должны использовать одинаковые ключи

Примеры правильных ключей:
javascript
// Для данных пользователя
['users', 'me']          // Текущий пользователь
['users', 123]           // Пользователь с ID 123
['users', 'list', { page: 1 }] // Список пользователей

// Для заметок
['notes', 'list']        // Все заметки
['notes', 456]           // Конкретная заметка

🎪 Что такое queryClient и invalidateQueries?
queryClient - это менеджер всех запросов
Представь, что это диспетчер, который знает обо всех useQuery в приложении.

invalidateQueries() - команда "перезагрузить!"
javascript
queryClient.invalidateQueries({ queryKey: ['users', 'me'] })

Что происходит:
React Query находит все запросы с ключом ['users', 'me']
Помечает их данные как "устаревшие"
Автоматически делает повторный запрос (refetch)
*/

/*
*Порядок оберток:
Provider (Redux) и BrowserRouter (роутинг) должны быть самыми внешними.
Неважно, какая обертка идет первой, но обычно BrowserRouter размещают ближе к App.

*Почему важно использовать QueryClientProvider?
Глобальный доступ - все компоненты получают доступ к одному экземпляру кеша
DevTools - включают инструменты разработчика для react-query
Префетчинг - позволяет заранее загружать данные
Мутации - управление побочными эффектами после изменений данных

*Интеграция с Redux
Ваше текущее приложение уже использует Redux. Важно понимать разницу:
Redux - для глобального состояния приложения
React Query - для управления асинхронными данными (API-запросами)
Они отлично работают вместе:
React Query заботится о данных с сервера
Redux управляет состоянием клиента (например, UI-состоянием)
*/
