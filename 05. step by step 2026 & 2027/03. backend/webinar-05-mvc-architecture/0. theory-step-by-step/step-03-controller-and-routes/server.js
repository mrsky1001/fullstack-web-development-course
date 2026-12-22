// Шаг 3: Итоговая схема MVC — server.js только подключает роутер и запускает порт
// express — веб-фреймворк для создания HTTP-сервера
const express = require('express');
// Подключаем файл маршрутов (booksRoutes.js сам вызывает контроллер booksController.js)
const booksRoutes = require('./booksRoutes');

// Создаём приложение Express
const app = express();
// Все запросы по префиксу /api/books передаём в роутер booksRoutes
app.use('/api/books', booksRoutes);

app.listen(4023, function () {
  console.log('Откройте: http://localhost:4023/api/books/2');
});
