# 📱 Клиентская часть — NoteFlow

React 19 + TypeScript 7 SPA (Vite 8) для NoteFlow. Общается с API на `http://localhost:4000`, использует TanStack Query, React Hook Form, Zod и SCSS Modules.

## 🚀 Запуск

Из корня монорепозитория:

```bash
pnpm install
pnpm dev:client
```

Или из папки `client/`:

```bash
cd client
pnpm install
pnpm dev
```

Приложение откроется на [http://localhost:5173](http://localhost:5173).

### Доступные команды

| Команда        | Что делает                                       |
| -------------- | ------------------------------------------------ |
| `pnpm dev`     | Запуск в режиме разработки                       |
| `pnpm build`   | Продакшн-сборка                                  |
| `pnpm preview` | Предпросмотр сборки                              |
| `pnpm lint`    | Biome lint (поиск проблем)                       |
| `pnpm format`  | `biome format --write` (автоформатирование)      |
| `pnpm check`   | `biome check --write` (линтинг + форматирование) |

## 🏗 Архитектура

```text
client/src/
├── api/                    # Запросы к серверу + Zod-валидация ответов
│   ├── Notes.ts            # API для заметок (fetchUserNotes, createNote, deleteNote, updateNote)
│   ├── User.ts             # API для пользователей (registerUser, loginUser, logoutUser, fetchMe)
│   ├── Types.ts            # TypeScript-типы для API (Note, User, ApiError, FormData)
│   └── queryClient.ts      # Единый экземпляр QueryClient
│
├── app/                    # Корневой компонент приложения
│   ├── App.tsx             # Роутинг, провайдеры, защита маршрутов
│   └── styles.module.scss
│
├── components/             # Общие UI-компоненты
│   ├── AuthForm/           # Контейнер форм авторизации
│   ├── Button/             # Стилизованная кнопка с isLoading
│   ├── ErrorMessage/       # Компонент отображения ошибок
│   ├── HomePage/           # Главная страница с Sidebar
│   ├── Loader/             # Индикатор загрузки
│   ├── Modal/              # Модальное окно (с доступностью)
│   ├── Sidebar/            # Боковая панель навигации
│   ├── ToastsContainer/    # Контейнер для уведомлений
│   ├── UserView/           # Отображение информации пользователя
│   └── Welcome/            # Приветственная страница
│
├── context/                # React Context
│   ├── ToastContext.tsx    # Контекст для уведомлений (useToast)
│   └── UserContext.tsx     # Контекст текущего пользователя (useUser)
│
├── hooks/                  # Кастомные хуки
│   ├── useScrollLock.ts    # Блокировка скролла при открытой модалке
│   ├── useToast.ts         # Хук для добавления уведомлений
│   └── useUser.ts          # Хук для получения текущего пользователя
│
├── icons/                  # SVG-иконки как React-компоненты
│   ├── CalendarIcon.tsx
│   ├── ChevronLeftIcon.tsx
│   ├── ChevronRightIcon.tsx
│   ├── HomeIcon.tsx
│   ├── NotesIcon.tsx
│   └── TrashIcon.tsx
│
├── lib/                    # Утилиты и конфигурации
│   └── queryClient.ts      # Настройка QueryClient (staleTime, gcTime, retry)
│
├── projects/               # Логика приложения NotesApp
│   └── NotesApp/
│       ├── components/
│       │   ├── AddNoteBtn/         # Кнопка создания заметки
│       │   ├── Button/             # Кнопка с вариантами стилей
│       │   ├── FormField/          # Обёртка для полей формы (label + input + error)
│       │   ├── NoteForm/           # Форма создания заметки
│       │   ├── NoteView/           # Карточка заметки
│       │   ├── NotesListView/      # Список заметок с пагинацией
│       │   ├── Pagination/         # Компонент пагинации
│       │   └── SearchField/        # Поле поиска
│       ├── LoginForm.tsx           # Форма входа
│       ├── RegisterForm.tsx        # Форма регистрации
│       └── styles.module.scss
│
├── styles/                 # Глобальные стили
│   ├── fonts.scss          # Подключение шрифтов
│   ├── main.scss           # Глобальные стили + CSS-переменные
│   └── variables.scss      # SCSS-переменные
│
└── main.tsx                # Точка входа (рендер App)
```
