// Шаг 3 (Routes — Маршруты): связывает адреса URL с функциями контроллера
// Подключается в server.js по префиксу /api/books

// express — веб-фреймворк для создания роутера
const express = require('express');
// express.Router() — создаёт мини-маршрутизатор для раздела /api/books
const router = express.Router();
// Подключаем контроллер, в котором лежит логика обработки запросов (MVC — Controller)
const booksController = require('./booksController');

// GET /api/books — получить список всех книг
router.get('/', booksController.getAll);
// GET /api/books/:id — получить одну книгу по её номеру
router.get('/:id', booksController.getById);

// Экспортируем роутер, чтобы подключить его в server.js
module.exports = router;
