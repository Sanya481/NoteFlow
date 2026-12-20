import { randomUUID } from 'crypto'
import { JSONFilePreset } from 'lowdb/node'

export interface INote {
  id: string
  title: string
  text: string
  userId: string
  createdAt: number
}

const database = await JSONFilePreset<Record<string, INote>>('notes.json', {})

export interface IGetAllNotesOptions {
  page?: number // номер текущей страницы (начинается с 0)
  pageSize?: number // количество заметок на одной странице (по умолчанию 10)
  searchString?: string // строка поиска, которая фильтрует заметки по содержанию текста
}

export interface IGetAllNotesResult {
  list: INote[]
  pageCount: number
}

export class Notes {
  static getAllForUser(
    userId: string,
    { page, pageSize, searchString }: IGetAllNotesOptions = {},
  ): IGetAllNotesResult {
    let list = Object.values(database.data).filter(
      (note) => note.userId === userId,
    )
    let pageCount = 1

    console.log('Filtering notes for userId:', userId)
    console.log('All notes:', database.data)

    // Фильтрация по searchString (если передан)
    if (searchString) {
      list = list.filter((post) =>
        post.text.toLowerCase().includes(searchString.toLowerCase()),
      )
    }

    // Пагинация (если переданы page и pageSize)
    if (page !== undefined && pageSize !== undefined) {
      pageCount = Math.ceil(list.length / pageSize) // Общее число страниц
      list = list.slice(page * pageSize, (page + 1) * pageSize) // Заметки для текущей страницы
    }

    return {
      list, // Заметки для текущей страницы
      pageCount, // Общее число страниц
    }
  }

  static async create(
    title: string,
    text: string,
    userId: string,
  ): Promise<INote> {
    const note: INote = {
      id: randomUUID(),
      title,
      text,
      userId,
      createdAt: Date.now(),
    }

    await database.update((data) => {
      data[note.id] = note
    })

    return note
  }

  // НОВЫЙ МЕТОД: Удаление заметки
  static async delete(noteId: string, userId: string): Promise<boolean> {
    // Получаем заметку из базы данных
    const note = database.data[noteId]

    // Проверяем существует ли заметка
    if (!note) {
      console.log(`Заметка с ID ${noteId} не найдена`)
      return false
    }

    // Проверяем принадлежит ли заметка пользователю
    if (note.userId !== userId) {
      console.log(
        `Пользователь ${userId} не имеет прав для удаления заметки ${noteId}`,
      )
      return false
    }

    // Удаляем заметку из базы данных
    await database.update((data) => {
      delete data[noteId]
    })

    console.log(`Заметка ${noteId} успешно удалена`)
    return true
  }

  // редактирование заметки
  static async update(
    noteId: string,
    userId: string,
    updates: { title?: string; text?: string },
  ): Promise<INote | null> {
    // Получаем заметку из базы данных
    const note = database.data[noteId]

    // Проверяем существует ли заметка
    if (!note) {
      console.log(`Заметка с ID ${noteId} не найдена`)
      return null
    }

    // Проверяем принадлежит ли заметка пользователю
    if (note.userId !== userId) {
      console.log(
        `Пользователь ${userId} не имеет прав для редактирования заметки ${noteId}`,
      )
      return null
    }

    // Создаём обновлённую заметку
    const updatedNote: INote = {
      ...note,
      ...updates,
      // Можно добавить поле updatedAt если нужно отслеживать изменения
      // updatedAt: Date.now()
    }

    // Сохраняем в базу данных
    await database.update((data) => {
      data[noteId] = updatedNote
    })

    console.log(`Заметка ${noteId} успешно обновлена`)
    return updatedNote
  }
}
