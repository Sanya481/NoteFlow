// Универсальный тип для API ошибок
export type ApiError<Field extends string = string> = {
  message?: string; // Основное сообщение об ошибке
  field?: Field; // Поле формы, к которому относится ошибка (опционально)
  code?: number; // HTTP статус код (409, 400 и т.д.)
  suggestions?: string[]; // Подсказки для пользователя
};

// Для авторизации
export type LoginFormData = {
  email: string;
  password: string;
};

// Для регистрации
export type RegisterFormData = {
  username: string;
  email: string;
  password: string;
};

// Определяет структуру данных формы
// "описание" данных, которые введёт пользователь в форму
export type NoteFormData = {
  title: string;
  text: string;
};

export interface ServerErrorNoteForm {
  message?: string; // Основное сообщение об ошибке
  errors?: Array<{
    field: 'title' | 'text'; // Поля точно совпадают с NoteFormData
    message: string;
  }>;
}

export type UserViewProps = {
  user: {
    id: string;
    username: string;
    email: string;
  };
};

export type UserData = {
  id: string;
  email: string;
  username: string;
};
