import { Router } from 'express'
import { z } from 'zod'

import { authorizeResponse, unauthorizeResponse } from '../auth.js'
import { IUser, Users, Passwords } from '../database'

export const authRouter = Router()

const RegisterSchema = z.object({
  username: z.string(),
  email: z.string().email({ message: 'Некорректный формат email' }),
  password: z.string(),
})

const LoginSchema = z.object({
  email: z.string().email({ message: 'Некорректный формат email' }),
  password: z.string(),
})

authRouter.post('/register', async (req, res) => {
  // 1. Валидация входящих данных
  const bodyParseResult = RegisterSchema.safeParse(req.body)
  // Если данные не прошли валидацию - возвращаем 400
  if (!bodyParseResult.success) {
    return res.status(400).json({
      message: bodyParseResult.error.message,
      errors: bodyParseResult.error.errors,
    })
  }

  const { username, email, password } = bodyParseResult.data

  let user: IUser
  // 2. Попытка создать пользователя
  try {
    user = await Users.create(username, email) // <- Здесь проверка на уникальность email!
  } catch (error) {
    // Если email занят - ловим ошибку и возвращаем 409
    return res.status(409).json({
      message: 'Этот email уже занят',
      field: 'email', // дополнительное поле для удобства фронтенда
      suggestions: [
        'Введите другой email',
        'Восстановите доступ, если это ваш email',
      ],
    })
  }
  // 3. Если email свободен - создаём пароль
  await Passwords.create(user.id, password)
  // 4. Авторизуем пользователя
  authorizeResponse(res, user.id).status(201).json({ id: user.id })
})

authRouter.post('/login', (req, res) => {
  const bodyParseResult = LoginSchema.safeParse(req.body)

  if (!bodyParseResult.success) {
    return res.status(400).json({
      message: 'Проверьте правильность введенных данных',
      errors: bodyParseResult.error.errors.map((err) => ({
        field: err.path[0], // 'email' или 'password'
        message: err.message, // сообщение от Zod
      })),
    })
  }

  const { email, password } = bodyParseResult.data

  const user = Users.findOne((user) => user.email === email)

  if (!user) {
    return res.status(404).json({
      message: 'Пользователь с таким email не найден',
      field: 'email',
      suggestions: [
        'Проверьте правильность email',
        'Зарегистрируйтесь, если у вас нет аккаунта',
      ],
    })
  }

  // 2. Проверяем пароль
  if (!Passwords.verify(user.id, password)) {
    return res.status(403).json({
      // 403 Forbidden
      message: 'Неверный пароль',
      field: 'password',
      suggestions: [
        'Попробуйте ввести пароль еще раз',
        'Восстановите пароль, если забыли',
      ],
    })
  }
  authorizeResponse(res, user.id).status(200).json({ id: user.id })
})

authRouter.post('/logout', (req, res) => {
  // При выходе:
  unauthorizeResponse(res).status(200).send()
})
