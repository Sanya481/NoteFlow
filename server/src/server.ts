import express, { json } from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'

import { usersRouter, notesRouter, authRouter } from './routes'

import { sleep } from './sleep.js'

const server = express()

server.listen(4000, () => {
  console.log('Server started on port 4000')
})

server.use(json(), cookieParser(), sleep([400, 1500]))

server.use(
  cors({
    origin: 'http://localhost:5173', //   URL твоего React-приложения
    credentials: true, // Разрешить куки
  }),
)

server.use('/users', usersRouter)

server.use('/notes', notesRouter)

server.use('/', authRouter)

/*
import express, { json } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { usersRouter, notesRouter, authRouter } from './routes';
import { sleep } from './sleep.js';

const server = express();

// Настройка CORS с разрешением кук
const corsOptions = {
  origin: 'http://localhost:5173', // фронтенд-адрес
  credentials: true, // Разрешаем передачу кук
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Подключаем middleware в правильном порядке
server.use(cors(corsOptions));
server.use(json());
server.use(cookieParser());
server.use(sleep([400, 1500]));

// Роуты
server.use('/users', usersRouter);
server.use('/notes', notesRouter);
server.use('/', authRouter);

// Обработка OPTIONS-запросов для CORS
server.options('*', cors(corsOptions));

server.listen(4000, () => {
  console.log('Server started on port 4000');
});

*/
