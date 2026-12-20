import { Outlet } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar';
import styles from './style.module.scss';

export const HomePage = () => {
  // console.log('Мы в HomePage')

  return (
    <div className={styles.homePage}>
      <Sidebar />
      <main className={styles.content}>
        <Outlet /> {/* ← Здесь будет Welcome или NotesApp */}
      </main>
    </div>
  );
};

/*
*Почему данные пришли, но TypeScript считает их undefined?
🧠 Ментальная модель работы React Query
Представьте, что useQuery — это коробка с данными, которая может быть в 3 состояниях:

Загрузка (isLoading: true) — коробка пустая (data: undefined)
Ошибка (isError: true) — в коробке записка "Ошибка" (data: undefined)
Успех — в коробке реальные данные (data: {id: ..., email: ...})

*🔍 Проблема TypeScript
TypeScript не умеет автоматически связывать проверки isLoading/isError с типом data. Для него всегда остаётся теоретическая возможность, что data — undefined, даже после всех проверок.

*React Query предоставляет несколько способов проверки состояния запроса:
*Статусы (status - строка):
pending - запрос выполняется
error - произошла ошибка
success - запрос успешно завершен

*Флаги (булевы значения):
isPending - аналогичен status === 'pending'
isError - аналогичен status === 'error'
isSuccess - аналогичен status === 'success'
*/
