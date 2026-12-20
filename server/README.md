# 🖥 Серверная часть — NoteFlow

Express 4 + TypeScript REST API для NoteFlow. Запускается на порту **4000**, работает с LowDB (JSON-файлы) и авторизацией через JWT в HTTP-only cookie `auth`.

## 🚀 Запуск

Из корня монорепозитория:

```bash
pnpm install
pnpm dev:server
```

Или из папки `server/`:

```bash
cd server
pnpm install
pnpm dev
```

Сервер стартует на [http://localhost:4000](http://localhost:4000).

## 🏗 Архитектура

```text
server/src/
├── auth.ts              # Функции авторизации (authorizeRequest, authorizeResponse, unauthorizeResponse)
├── database/
│   ├── index.ts         # Инициализация LowDB
│   ├── Notes.ts         # Коллекция заметок
│   ├── Users.ts         # Коллекция пользователей
│   └── Passwords.ts     # Хэши паролей
├── routes/
│   ├── index.ts         # Подключение всех роутеров
│   ├── auth.ts          # /register, /login, /logout
│   ├── notes.ts         # /notes (GET, POST, DELETE, PATCH)
│   └── users.ts         # /users/me
├── server.ts            # Express-приложение, middleware, запуск сервера
└── sleep.ts             # Утилита для имитации задержки
```

## 🔌 API

Авторизация реализована через cookie `auth` (JWT). Для защищённых роутов клиент отправляет запросы с `credentials: 'include'`.

| Метод | Путь | Авторизация | Принимает | Возвращает | Возможные ошибки |
| --- | --- | --- | --- | --- | --- |
| **POST** | `/register` | ❌ | `username`, `email`, `password` (JSON) | `201` + `{ id }` | `400` — валидация Zod; `409` — email занят |
| **POST** | `/login` | ❌ | `email`, `password` (JSON) | `200` + `{ id }` | `400` — валидация; `404` — пользователь не найден; `403` — неверный пароль |
| **POST** | `/logout` | ❌ | — | `200 OK` (cookie очищен) | — |
| **GET** | `/notes` | ✅ | query: `page`, `pageSize`, `searchString` | `200` + `{ list, pageCount }` | `401` — не авторизован; `400` — некорректные query-параметры |
| **POST** | `/notes` | ✅ | `title`, `text` (JSON) | `201` + `{ id }` | `401`; `400` — валидация Zod |
| **DELETE** | `/notes/:id` | ✅ | — | `200` + `{ success: true, message }` | `401`; `404` — заметка не найдена / нет прав |
| **PATCH** | `/notes/:id` | ✅ | `title?`, `text?` (JSON) | `200` + обновлённая заметка | `401`; `400` — валидация; `404` — не найдено / нет прав |
| **GET** | `/users/me` | ✅ | — | `200` + данные пользователя `{ id, email, username }` | `401`; `404` — пользователь не найден |

**Итого:** 8 эндпоинтов — 3 публичных (`/register`, `/login`, `/logout`) и 5 защищённых.

### Формат ошибок

Ошибки возвращаются в формате:

```json
{
  "message": "Текст ошибки",
  "errors": {}
}
```

Поле `errors` может отсутствовать или содержать детали валидации полей.

## ⚙️ Переменные окружения

| Переменная | Где используется |
| --- | --- |
| `NODE_ENV` | В роутере `/notes` — подробные сообщения об ошибках включаются только при `development` |

Порт `4000` задан в `server/src/server.ts`. Отдельных `PORT` / `JWT_SECRET` в текущей версии кода нет.

## 🗄 Хранилище (LowDB)

LowDB хранит данные в JSON-файлах. Файлы создаются автоматически при первом обращении и обновляются при изменении данных. Они добавлены в `.gitignore`, так как это локальные учебные данные:

| Файл | Содержимое |
| --- | --- |
| `notes.json` | Заметки: `{ id, title, text, userId, createdAt }` |
| `users.json` | Пользователи: `{ id, username, email }` |
| `passwords.json` | Хэши паролей по `userId` |