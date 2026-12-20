import { Router } from 'express'
import { z } from 'zod'

import { authorizeRequest } from '../auth.js'
import { IGetAllNotesOptions, Notes } from '../database'

export const notesRouter = Router()

const GetNotesSchema = z
  .object({
    page: z.string().default('0'),
    pageSize: z.string().default('10'),
    searchString: z.string().optional(),
  })
  .transform(
    ({
      page,
      pageSize,
      searchString,
    }): Omit<IGetAllNotesOptions, 'userId'> => ({
      page: Number(page),
      pageSize: Number(pageSize),
      searchString,
    }),
  )

// получить все заметки
notesRouter.get('/', (req, res) => {
  const userId = authorizeRequest(req)
  const queryParseResult = GetNotesSchema.safeParse(req.query)

  if (!userId) {
    return res.status(401).json({
      error: 'Не авторизован',
      details: 'Требуется вход в систему',
    })
  }

  if (!queryParseResult.success) {
    return res.status(400).json({
      error: 'Неверные параметры запроса',
      details: queryParseResult.error.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    })
  }

  try {
    const notes = Notes.getAllForUser(userId, queryParseResult.data)
    res.status(200).json(notes)
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : 'Неизвестная ошибка'

    res.status(500).json({
      error: 'Ошибка при получении заметок',
      details:
        process.env.NODE_ENV === 'development' ? errorMessage : undefined,
    })
  }
})

const CreateNoteSchema = z.object({
  title: z.string().min(1),
  text: z.string().min(10),
})

// создать заметку
notesRouter.post('/', async (req, res) => {
  const userId = authorizeRequest(req)

  if (!userId) {
    return res.status(401).json({
      errors: [
        {
          field: 'auth',
          message: 'Требуется авторизация',
        },
      ],
    })
  }

  const bodyParseResult = CreateNoteSchema.safeParse(req.body)

  if (!bodyParseResult.success) {
    return res.status(400).json({
      errors: bodyParseResult.error.errors.map((e) => ({
        field: e.path[0], // Берем только первое поле пути (['title'] вместо ['title', ...])
        message: e.message,
      })),
    })
  }

  try {
    const post = await Notes.create(
      bodyParseResult.data.title,
      bodyParseResult.data.text,
      userId,
    )
    res.status(201).json({ id: post.id })
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : 'Неизвестная ошибка'

    res.status(500).json({
      error: 'Не удалось создать заметку',
      details:
        process.env.NODE_ENV === 'development' ? errorMessage : undefined,
    })
  }
})

// удалить заметку по ID
notesRouter.delete('/:id', async (req, res) => {
  const userId = authorizeRequest(req)
  const noteId = req.params.id

  if (!userId) {
    return res.status(401).json({
      error: 'Не авторизован',
      details: 'Требуется вход в систему',
    })
  }

  try {
    // Вызываем метод удаления из базы данных
    const success = await Notes.delete(noteId, userId)

    if (success) {
      res.status(200).json({
        success: true,
        message: 'Заметка удалена',
      })
    } else {
      res.status(404).json({
        error: 'Заметка не найдена',
        details: 'Возможно, она уже была удалена или у вас нет прав доступа',
      })
    }
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : 'Неизвестная ошибка'

    res.status(500).json({
      error: 'Ошибка при удалении заметки',
      details:
        process.env.NODE_ENV === 'development' ? errorMessage : undefined,
    })
  }
})

const UpdateNoteSchema = z.object({
  title: z.string().min(1).optional(),  // ОБА поля обязательные для полного обновления
  text: z.string().min(10).optional(),
})

// Эндпоинт обновления заметки
notesRouter.patch('/:id', async (req, res) => {
  const userId = authorizeRequest(req)
  const noteId = req.params.id

  if (!userId) {
    return res.status(401).json({
      error: 'Не авторизован',
      details: 'Требуется вход в систему',
    })
  }

  const bodyParseResult = UpdateNoteSchema.safeParse(req.body)

  if (!bodyParseResult.success) {
    return res.status(400).json({
      errors: bodyParseResult.error.errors.map((e) => ({
        field: e.path[0],
        message: e.message,
      })),
    })
  }

  try {
    const updatedNote = await Notes.update(
      noteId, 
      userId, 
      bodyParseResult.data
    )
    
    if (updatedNote) {
      res.status(200).json(updatedNote)
    } else {
      res.status(404).json({
        error: 'Заметка не найдена или нет прав доступа',
      })
    }
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : 'Неизвестная ошибка'

    res.status(500).json({
      error: 'Ошибка при обновлении заметки',
      details:
        process.env.NODE_ENV === 'development' ? errorMessage : undefined,
    })
  }
})
