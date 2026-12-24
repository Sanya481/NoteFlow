# 📝 NoteFlow — Fullstack-приложение для управления заметками

<div align="center">
  <p>Современное SPA-приложение с авторизацией, CRUD-операциями и поиском заметок</p>

  <img alt="React" src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C8?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img alt="TanStack Query" src="https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white" />
  <img alt="Zod" src="https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img alt="Express" src="https://img.shields.io/badge/Express-CC0000?style=for-the-badge&logo=express&logoColor=white" />
  <img alt="Biome" src="https://img.shields.io/badge/Biome-60A5FA?style=for-the-badge&logo=biome&logoColor=white" />

  <p><strong>🚀 Быстрый старт · 💪 Строгая типизация · 🔐 Безопасная авторизация</strong></p>
</div>

> 🚀 Выполнено в рамках курса **«React.js»**  
> ✨ Профессия «Веб-разработчик на PHP 3.0» от Skillbox

---

## 📸 Скриншоты

### Авторизация и регистрация
![Экран авторизации NoteFlow](./client/public/assets/images/auth-screen.webp)

### Работа с заметками
![Список заметок NoteFlow](./client/public/assets/images/notes-dashboard.webp)

## 📖 Описание проекта

**NoteFlow** — полнофункциональное Fullstack-приложение для управления заметками. Проект демонстрирует взаимодействие React-клиента с Express-сервером, работу с состоянием запросов и строгую валидацию данных.

### 🎯 Ключевые возможности

- 🔐 **Авторизация** — регистрация и вход. Токен хранится в HTTP-only Cookie, что защищает от XSS.
- 📝 **CRUD-операции** — создание, чтение, обновление и удаление заметок.
- ✅ **Валидация** — `react-hook-form` + схемы **Zod** на клиенте, Zod на сервере.
- ⚡ **Состояние сервера** — **TanStack Query**: кэширование, инвалидация, `isPending`, `error`.
- 🛡 **Обработка ошибок сервера** — ошибки подсвечиваются под нужным полем формы.
- ♿ **Доступность** — ARIA-атрибуты, семантическая разметка форм.

---

## 🏗 Архитектура монорепозитория

Проект организован как **pnpm workspace**:

```text
NoteFlow/
├── client/                 # Frontend (React SPA, Vite)
│   ├── src/
│   │   ├── api/            # Запросы к серверу, типы, queryClient
│   │   ├── app/            # Корневой компонент App и его стили
│   │   ├── components/     # Общие UI-компоненты
│   │   ├── context/        # ToastContext, UserContext
│   │   ├── hooks/          # Кастомные хуки
│   │   ├── icons/          # SVG-иконки как React-компоненты
│   │   ├── projects/       # Логика приложения NotesApp
│   │   └── styles/         # Глобальные стили и переменные
│   ├── biome.json          # Конфигурация Biome (линтер + форматтер)
│   └── package.json
│
├── server/                 # Backend (Express REST API)
│   ├── src/
│   │   ├── database/       # LowDB: Notes, Users, Passwords
│   │   ├── routes/         # auth, notes, users
│   │   ├── auth.ts         # JWT / cookie
│   │   └── server.ts       # Точка входа (порт 4000)
│   └── package.json
│
├── package.json            # Корневые скрипты (private: true)
├── pnpm-workspace.yaml     # Пакеты workspace
└── pnpm-lock.yaml
```

## Подробности по каждой части

- 📱 **Клиент** — [client/README.md](./client/README.md)
- 🖥 **Сервер** — [server/README.md](./server/README.md)

---

## 🚀 Запуск локально

Требуется pnpm (проект настроен как workspace).

```bash
# 1. Клонировать репозиторий
git clone https://github.com/Sanya481/NoteFlow.git
cd NoteFlow

# 2. Установить все зависимости для монорепозитория
pnpm install

# 3. Запустить сервер (терминал 1)
pnpm dev:server
# API: http://localhost:4000

# 4. Запустить клиент (терминал 2)
pnpm dev:client
# Приложение: http://localhost:5173
```
