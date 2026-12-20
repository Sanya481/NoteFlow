import type { ApiError, LoginFormData } from '@api/Types';
import { loginUser } from '@api/User';
import { FormField } from '@projects/NotesApp/components/FormField';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import useToast from '@/hooks/useToast';
import { Button } from '@/projects/NotesApp/components/Button';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
// import { Loader } from '@components/Loader'
import styles from './styles.module.scss';

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm<LoginFormData>();

  const navigate = useNavigate();
  const { addToast } = useToast();

  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: LoginFormData) =>
      loginUser(email, password),
    onSuccess: async () => {
      // console.log('authResponse login', authResponse);
      // Инвалидируем кеш и ждём перезапроса
      await queryClient.invalidateQueries({
        queryKey: ['users', 'me'],
      });

      addToast({ message: 'Вход успешно выполнен!', type: 'success' });
      reset();
      navigate('/');
    },
    onError: (error: ApiError<keyof LoginFormData>) => {
      // console.log('Ошибки формы:', errors);
      if (
        error.field &&
        ['email', 'username', 'password'].includes(error.field)
      ) {
        setError(error.field, {
          type: 'server',
          message: error.message || 'Ошибка валидации',
        });
      } else {
        setError('root.serverError', {
          type: 'server',
          message: error.message || 'Ошибка авторизации',
        });
      }
    },
  });

  const onSubmit: SubmitHandler<LoginFormData> = (formData) => {
    // console.log(formData)
    // reset()
    loginMutation.mutate(formData);
  };

  return (
    <form className={styles.loginForm} onSubmit={handleSubmit(onSubmit)}>
      {/* Область для вывода общих серверных ошибок */}
      {errors.root?.serverError && (
        <div
          className="server-error"
          style={{ color: 'red', marginBottom: '1rem' }}
        >
          {errors.root.serverError.message}
        </div>
      )}
      <FormField
        label="Email"
        htmlFor="login-email"
        errorMessage={errors.email?.message}
      >
        <input
          id="login-email"
          type="email"
          {...register('email', {
            required: 'Введите email',
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: 'Некорректный email',
            },
            minLength: {
              value: 5,
              message: 'Не менее пяти символов',
            },
          })}
        />
      </FormField>

      <FormField
        label="Пароль"
        htmlFor="login-password"
        errorMessage={errors.password?.message}
      >
        <input
          id="login-password"
          type="password"
          {...register('password', {
            required: 'Введите пароль',
            minLength: {
              value: 8,
              message: 'Не менее восьми символов',
            },
          })}
        />
      </FormField>
      {/* {loginMutation.isPending ? <Loader /> : ''} */}

      {/* Выводим ошибку */}

      {loginMutation.error && <ErrorMessage error={loginMutation.error} />}

      <Button type="submit" isLoading={loginMutation.isPending}>
        {loginMutation.isPending ? 'Вхожу...' : 'Вход'}
      </Button>
    </form>
  );
};

/*
201 Created → создаёт пользователя 
*/

/*
400 → (Bad Request) - неправильные данные, Ошибки валидации полей
401 → (Unauthorized) - пользователь не авторизован
403 → Неверный пароль
404 → пользователь не найден
409 → (Conflict) Если email занят → возвращает ошибку
*/

/*
Что значит - queryClient.invalidateQueries({ queryKey: ['users', 'me'] }) и почему мы говорим, что "Данные устарели!"

🤔 Представь такую ситуацию:
Ты только что зарегистрировался в новом приложении. Ты ввел свои данные, нажал "Зарегистрироваться", и сервер тебе ответил: "Всё ок, пользователь создан!".

Но вот незадача: Твое приложение состоит из множества компонентов, и они не знают, что только произошла регистрация!

🎪 А теперь - аналогия с кафе
Представь, что твое приложение - это кафе, а queryClient - это главный администратор.

useQuery(['users', 'me']) - это как официант, который периодически спрашивает у администратора: "А какой сейчас пользователь залогинен?"

Администратор смотрит в свою тетрадку (кеш) и говорит: "Никого нет" (null)

Ты регистрируешься (useMutation), и потом говоришь администратору:

"Эй, данные о пользователе устарели! Проверь еще раз!"

Администратор идет к серверу (буквально!) и возвращается с новыми данными: "О! Теперь у нас есть пользователь Иван!"

🔍 Что значит "устарели" в этом контексте?
Это не значит, что данные действительно старые по времени. Это значит:

"Эй, React Query! Мир изменился! Тот ответ, что у тебя есть в кеше - больше не актуален! Сходи запроси свежие данные!"

🧠 Конкретно в твоем случае:
До регистрации: useQuery(['users', 'me']) спрашивает: "Есть залогиненный пользователь?"

Ответ: "Нет" (null)
Этот ответ сохраняется в кеше
После регистрации: Ты говоришь: "Данные о пользователе устарели!"
useQuery понимает: "О! Надо перепроверить!"
Делает новый запрос fetchMe
Сервер по куке понимает: "Ага, это же Иван!"
Возвращает данные пользователя
useQuery обновляет кеш
Все компоненты видят нового пользователя

💡 Почему это нужно даже для нового приложения?
Потому что кеш живет своей жизнью! useQuery мог уже сделать запрос и сохранить ответ "пользователя нет". Без invalidateQueries он будет продолжать верить этому старому ответу.

🎯 Простая аналогия:
Представь, что ты спросил друга: "Есть еда в холодильнике?"
Друг посмотрел и сказал: "Нет".

Ты пошел в магазин, купил еды, положил в холодильник.

Теперь ты говоришь другу: "Эй, перепроверь холодильник!"
Друг смотрит снова: "О! Теперь есть еда!"

Без твоего "перепроверь!" друг продолжал бы думать, что холодильник пустой.

👍 Выводы:
invalidateQueries - это не про "старые данные", а про "мир изменился, обнови свое представление о реальности!"

Это способ сказать React Query: "Не верь тому, что ты знал раньше! Сходи узнай, как обстоят дела сейчас!"

Именно поэтому это работает даже в совершенно новом приложении! 🚀
*/
