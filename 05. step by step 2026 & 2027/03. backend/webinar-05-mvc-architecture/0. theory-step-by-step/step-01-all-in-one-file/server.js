// Шаг 1: Данные, маршруты и проверки пока смешаны в одном файле
// Запуск: node server.js → http://localhost:4021/api/books

// express — веб-фреймворк для создания сервера и маршрутов
const express = require('express');
// Создаём приложение Express
const app = express();

// Временный массив книг (пока хранится прямо в server.js — на Шаге 2 вынесем в отдельный файл)
const books = [
  { id: 1, title: 'Ревизор', author: 'Н. В. Гоголь' },
  { id: 2, title: 'Капитанская дочка', author: 'А. С. Пушкин' }
];

// Маршрут GET /api/books — возвращает весь список книг
app.get('/api/books', function (req, res) {
  return res.json(books);
});

// Маршрут GET /api/books/:id — возвращает одну книгу по её номеру из адреса URL
app.get('/api/books/:id', function (req, res) {
  // 1. Забираем номер книги из адреса URL (например, из /api/books/1 получим '1')
  const bookId = req.params.id;

  // 2. Ищем книгу с таким номером в массиве books
  // Используем ==, потому что из URL приходит строка '1', а в массиве id — число 1
  let foundBook = null;
  books.forEach(function (book) {
    if (book.id == bookId) {
      foundBook = book;
    }
  });

  // 3. Если книга не нашлась — формируем объект ошибки и отправляем статус 404 (Не найдено)
  if (!foundBook) {
    const notFoundResponse = { error: 'Книга не найдена' };
    return res.status(404).json(notFoundResponse);
  }

  // 4. Отправляем найденную книгу клиенту в формате JSON
  return res.json(foundBook);
});

// Запускаем сервер на порту 4021
app.listen(4021, function () {
  console.log('Откройте: http://localhost:4021/api/books');
});
