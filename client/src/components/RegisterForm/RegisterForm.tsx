import type { ApiError, RegisterFormData } from '@api/Types';
import { registerUser } from '@api/User';
import ErrorMessage from '@components/ErrorMessage/ErrorMessage';
import { FormField } from '@projects/NotesApp/components/FormField';
// import { Loader } from '@components/Loader'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import useToast from '@/hooks/useToast';
import { Button } from '@/projects/NotesApp/components/Button';
import styles from './styles.module.scss';

export const RegisterForm = () => {
  // Инициализация формы
  const {
    register, // Функция для регистрации полей (Привязывает <input> к форме и добавляет валидацию)
    handleSubmit, // Функция для обработки отправки формы
    formState: { errors }, // состояние формы (errors - Объект с ошибками валидации, isSubmiting - true, если форма отправляется)
    setError, //для ручной установки ошибок (например, после API).
  } = useForm<RegisterFormData>();

  const navigate = useNavigate();
  const { addToast } = useToast();

  const queryClient = useQueryClient();

  const registerMutation = useMutation({
    mutationFn: ({ username, email, password }: RegisterFormData) =>
      registerUser(username, email, password),
    onSuccess: async () => {
      // Инвалидируем кеш - React Query сам перезапросит данные с обновлёнными куками
      await queryClient.invalidateQueries({
        queryKey: ['users', 'me'],
      });

      addToast({ message: 'Регистрация прошла успешно!', type: 'success' });
      navigate('/');
    },
    // 3. Что делать при ошибке
    onError: (error: ApiError<keyof RegisterFormData>) => {
      // Логируем ошибки
      // автоматически типизируется на основе RegisterFormData
      // console.log('Ошибка сервера:', error);
      // console.log('Ошибки формы:', errors);

      if (error.field === 'email') {
        setError('email', { type: 'server', message: error.message });
      } else {
        setError('root', {
          type: 'server',
          message: error.message || 'Ошибка',
        });
      }
    },
  });

  // console.log('Ошибка мутации:', registerMutation)

  // Отправка формы
  // handleSubmit собирает все данные из формы в объект formData
  const onSubmit: SubmitHandler<RegisterFormData> = (formData) => {
    // mutate — функция для отправки данных.
    registerMutation.mutate(formData);
  };

  return (
    <form className={styles.registerForm} onSubmit={handleSubmit(onSubmit)}>
      <FormField
        label="Имя"
        htmlFor="register-username"
        errorMessage={errors.username?.message}
      >
        <input
          id="register-username"
          type="text"
          placeholder="Ваше имя"
          {...register('username', {
            required: 'Имя обязательно',
            minLength: {
              value: 5,
              message: 'Минимум 5 символов',
            },
          })}
        />
      </FormField>

      <FormField
        label="Email"
        htmlFor="register-email"
        errorMessage={errors.email?.message}
      >
        <input
          id="register-email"
          type="email"
          placeholder="test@example.com"
          {...register('email', {
            required: 'Введите email',
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: 'Некорректный email',
            },
          })}
        />
      </FormField>
      <FormField
        label="Пароль"
        htmlFor="register-password"
        errorMessage={errors.password?.message}
      >
        <input
          id="register-password"
          type="password"
          {...register('password', {
            required: 'Введите пароль',
            minLength: {
              value: 8,
              message: 'Минимум 8 символов',
            },
          })}
        />
      </FormField>
      {errors.root && <p style={{ color: 'red' }}>{errors.root.message}</p>}

      {/* {registerMutation.isPending ? <Loader /> : ''} */}

      {registerMutation.isError && (
        <ErrorMessage error={registerMutation.error} />
      )}
      {/* Общая ошибка (500, Network Error и т.д.) */}
      <Button type="submit" isLoading={registerMutation.isPending}>
        {registerMutation.isPending ? 'Регистрирую...' : 'Зарегистрироваться'}
      </Button>
    </form>
  );
};

/*
? Вопросы 
*1. Почему isSubmitting не работает?
Что делает isSubmitting в react-hook-form?
Это флаг, который становится true, когда:

*Форма отправлена (handleSubmit вызван).
До завершения onSubmit.

*Почему он не работает?
Потому что useMutation перехватывает управление состоянием загрузки.

*Как это происходит?
Ты нажимаешь "Зарегистрироваться" → handleSubmit запускает onSubmit.
Внутри onSubmit вызывается registerMutation.mutate().
useMutation берёт управление на себя:
У него есть свой флаг isPending (бывший isLoading). = запрос начался, но ещё не завершился (включая момент перед первым вызовом).
react-hook-form "не знает", что запрос ещё идёт, потому что mutate не возвращает Promise.
*/

/*
*🔹 Шаг 1: Отправка POST-запроса
const registerResponse = await fetch('http://localhost:4000/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(user),
});
Пользователь заполняет форму и нажимает кнопку → вызывается handleSubmit.
Формируется POST-запрос на сервер /register с данными пользователя (username, email, password).

*🔹 Шаг 2: Проверка ответа сервера (!registerResponse.ok)
if (!registerResponse.ok) {
  const errorData = await registerResponse.json();
  throw new Error(errorData.message || 'Некорректный формат email');
}
*Что делает этот блок?
registerResponse.ok — проверяет, успешен ли ответ (коды 200-299).
Если false (например, 400 Bad Request, 500 Server Error), заходим в условие.
errorData = await registerResponse.json() — пытаемся прочитать тело ошибки (если сервер его вернул).
throw new Error(...) — создаём новую ошибку с сообщением от сервера (или дефолтным).
Эта ошибка передаётся в ближайший catch (см. шаг 4).

*🔹 Шаг 3: Успешный ответ (200-299)
const data = await registerResponse.json();
console.log('Успех:', data);
navigate('/layout'); // Переход на страницу после успешной регистрации
Если ответ успешный, парсим JSON и перенаправляем пользователя (navigate).

*🔹 Шаг 4: Обработка ошибок в catch
javascript
catch (error) {
  setError(error.message); // Показываем ошибку в интерфейсе
  console.error('Ошибка:', error);
}
* Откуда берётся error?
Из throw new Error(...) (шаг 2).
Из сетевых ошибок (если сервер недоступен, CORS и т.д.).

*🔹 Итог: цепочка выполнения
Пользователь отправляет форму → handleSubmit.
Запрос уходит на сервер:
Успех (200-299) → парсим ответ → переход на /layout.
Ошибка (!ok) → парсим ошибку → throw new Error → попадаем в catch.
В catch:
Показываем ошибку в интерфейсе (setError).
В finally:
Разблокируем кнопку (setIsLoading(false)).

*🔹 Примеры сценариев
*1. Успешная регистрация
Сервер отвечает 200 OK → try → navigate('/layout') → finally.

*2. Ошибка валидации (400 Bad Request)
Сервер отвечает 400 + { "message": "Email уже занят" } →
registerResponse.ok → throw new Error("Email уже занят") →
catch → setError("Email уже занят") → finally.

*3. Сервер сломался (500 Internal Error)
Сервер отвечает 500 →
registerResponse.ok → throw new Error("Некорректный формат email") →
catch → setError("Некорректный формат email") → finally.

*4. Нет интернета
fetch падает с Network Error →
сразу в catch → setError("Network Error") → finally.

*/

/*
Что такое useMutation 

useMutation - для операций, которые изменяют данные (POST, PUT, DELETE)

1. useMutation - это менеджер состояния для асинхронных операций
Он не заменяет fetch, а управляет всеми сопутствующими состояниями:

Загрузка
Ошибки
Успешное выполнение
Данные

2. Разделение ответственности
react-hook-form → управление формой и валидация
useMutation → управление запросами и состояниями
fetch → непосредственно HTTP запросы

3. credentials: 'include' → для аутентификации через куки
Это механизм, который позволяет серверу идентифицировать пользователя в последующих запросах.

Проблема, которую решает useMutation:
Без useMutation тебе пришлось бы вручную управлять:

Состоянием загрузки (isLoading)
Состоянием ошибки (error)
Повторными запросами
Кешированием
Оптимистичными обновлениями
Отменой запросов

useMutation дает тебе готовые состояния:

isPending - идет ли запрос прямо сейчас
isError - была ли ошибка
isSuccess - успешно ли выполнился
error - объект ошибки (если есть)
data - данные с сервера
*/
