import jwt from 'jsonwebtoken'
import { Request, Response } from 'express'

export function createToken(userId: string): string {
  return jwt.sign({ userId }, 'secret') // Создаём JWT
}

export function authorizeToken(token: string): string | undefined {
  let result: jwt.JwtPayload | string

  try {
    result = jwt.verify(token, 'secret')
  } catch (error) {
    return undefined
  }

  if (typeof result === 'object') {
    return result.userId
  }

  return undefined
}

export function authorizeRequest(request: Request): string | undefined {
  const token = request.cookies.auth // Извлекаем токен из кук

  // Проверяем подпись
  if (typeof token === 'string') {
    return authorizeToken(token)
  }
}

export function authorizeResponse(
  response: Response,
  userId: string,
): Response {
  return response.cookie('auth', createToken(userId), {
    httpOnly: true, // Недоступна из JS
    secure: false, // false для localhost (true для HTTPS)
    sameSite: 'lax', // или 'none' если secure: true
    maxAge: 24 * 60 * 60 * 1000, // 1 день
    domain: 'localhost', // ⭐ ВАЖНО! Добавь это!
  })
}

export function unauthorizeResponse(response: Response): Response {
  return response.clearCookie('auth') // Удаляем куку
}

/*
1. domain: 'localhost'
Без этого кука будет привязана к полному домену (включая порт), например localhost:4000. Но твой фронтенд на localhost:5173 - это другой "домен" для браузера!

2. sameSite: 'lax'
Разрешает отправку кук между localhost на разных портах.

3. secure: false
Для localhost без HTTPS нужно false.
*/