import { z } from 'zod';

// *Схема (UserSchema):
// определяете структуру данных пользователя с помощью Zod (библиотека для валидации)
// Это валидатор, который проверяет, что данные соответствуют определённой структуре
// Используется во время выполнения (runtime)
// Содержит правила валидации (например, z.string().email())
// Схема для ответов login/register (только id)
export const AuthResponseSchema = z.object({
  id: z.string(),
});

// Схема для полных данных пользователя (из /users/me)
export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  username: z.string(),
});

// *Тип (User):
// Это TypeScript-тип, который существует только на этапе разработки
// Используется для проверки типов при компиляции
// Исчезает после компиляции в JavaScript
export type AuthResponse = z.infer<typeof AuthResponseSchema>;
export type User = z.infer<typeof UserSchema>;
// Эквивалентно:
// type User = { id: string }

// схемы для описания структуры данных
// Для обратной совместимости
export const LoginUserSchema = UserSchema;

// С помощью z.infer автоматически получаем TypeScript-типы
// Эквивалентно:
// type LoginUserData = { id: string; username: string; email: string }
export type LoginUserData = User;

export async function fetchUserNotes(page = 0, pageSize = 10) {
  const response = await fetch(
    `http://localhost:4000/notes?page=${page}&pageSize=${pageSize}`,
    {
      credentials: 'include',
    },
  );
  if (!response.ok) {
    throw new Error('Failed to fetch notes');
  }

  const data = await response.json();
  // console.log('Server response fetchUserNotes:', data);
  return data;
}

async function validateResponse(response: Response): Promise<Response> {
  // И при РЕГИСТРАЦИИ и при АВТОРИЗАЦИИ возвращает id
  // данные получаем с помощью fetchMe
  const data = await response.json();

  if (!response.ok) {
    if (response.status === 401) {
      throw { status: 401, message: 'Требуется авторизация' };
    }

    console.error('Server error:', data); // Логируем ошибку
    // Бросаем ошибку с message
    // throw new Error(errorData.message || 'Ошибка сервера') // → new Error() ожидает строку, а не объект.
    // ИЛИ весь объект (если нужен field)
    throw { ...data };
  }

  // console.log('Server response:', data); // Логируем успешный ответ
  return data;
}

export async function loginUser(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const loginResponse = await fetch('http://localhost:4000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
    credentials: 'include',
  });

  const data = await validateResponse(loginResponse);
  // console.log('Server login response:', data);
  return AuthResponseSchema.parse(data); // ← Только id
}

// Это просто функция, которая делает POST-запрос
export async function registerUser(
  username: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  const registerResponse = await fetch('http://localhost:4000/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, email, password }),
    credentials: 'include',
  });

  const data = await validateResponse(registerResponse);
  // console.log('Server register response:', data);
  return AuthResponseSchema.parse(data); // ← Только id
}

// Простая проверка авторизации
export async function fetchMe(): Promise<User | null> {
  // console.log('🔄 Проверяем авторизацию...');

  try {
    const response = await fetch('http://localhost:4000/users/me', {
      credentials: 'include',
    });

    // console.log('📨 Статус ответа:', response.status);

    if (response.status === 401) {
      // console.log('🔒 Пользователь не авторизован');
      return null;
    }

    if (!response.ok) {
      // console.log('❌ Ошибка сервера:', response.status);
      return null;
    }

    const data = await response.json();
    // console.log('✅ Данные пользователя:', data);
    return UserSchema.parse(data); // ← Полные данные
  } catch (error) {
    console.error('❌ Ошибка сети:', error);
    return null;
  }
}

// export async function fetchUser(id: string): Promise<LoginUserData> {
//   const response = await fetch(`http://localhost:4000/users/${id}`)
//   if (!response.ok) throw new Error('Пользователь не найден')
//   const data = await response.json()
//   console.log('Данные из /users/:', data) // Логируем успешный ответ
//   return LoginUserSchema.parse(data)
// }

export async function createNote(title: string, text: string) {
  const noteResponse = await fetch('http://localhost:4000/notes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json', // Content-Type говорит серверу "в каком формате я отправляю данные".
    },
    body: JSON.stringify({ title, text }), // // Когда отправляешь JSON в теле запроса - Content-Type нужен
    credentials: 'include',
  });
  const data = await validateResponse(noteResponse);
  // console.log('Данные от createNote:', data);
  return data;
}

export async function deleteNote(id: string) {
  const response = await fetch(`http://localhost:4000/notes/${id}`, {
    method: 'DELETE',
    credentials: 'include', // ← Важно для кук авторизации!
  });

  const data = await validateResponse(response);
  // console.log('Данные от deleteNote:', data);
  return data;
}

/*
*Все проблемы на пути

*Почему [object Object]?
Когда ты передаёшь объект в new Error(), он автоматически конвертируется в строку через .toString(). Потому что new Error() ожидает строку, а не объект.

Результат: [object Object] (стандартное поведение JavaScript).
*👉Ошибки нужно бросать как строки (throw new Error(message))


*/
