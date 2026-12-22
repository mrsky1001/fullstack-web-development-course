// Шаг 4: Подключение отдельного файла маршрутов через app.use
// Запуск: node server.js → http://localhost:4014/api/notes

// express — веб-фреймворк для создания сервера
const express = require('express');
// Подключаем наш собственный файл-роутер из текущей папки
const notesRoutes = require('./notesRoutes');

const app = express();

// Все запросы, начинающиеся с /api/notes, перенаправляем в роутер notesRoutes
app.use('/api/notes', notesRoutes);

app.listen(4014, function () {
  console.log('Откройте: http://localhost:4014/api/notes');
});
