// Шаг 2: Вынесли массив данных в отдельный файл booksData.js
// express — веб-фреймворк для создания сервера и маршрутов
const express = require('express');
// Подключаем массив книг из отдельного локального модуля (./booksData.js)
const books = require('./booksData');

// Создаём приложение Express
const app = express();

app.get('/api/books', function (req, res) {
  return res.json(books);
});

app.listen(4022, function () {
  console.log('Откройте: http://localhost:4022/api/books');
});
