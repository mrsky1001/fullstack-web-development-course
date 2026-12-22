// Шаг 1: Чтение параметра :id из URL (req.params.id)
// Запуск: node server.js → http://localhost:4011/notes/1

// express — веб-фреймворк для создания HTTP-сервера и маршрутов
const express = require('express');
// Создаём объект веб-приложения Express
const app = express();

const notes = [
  { id: 1, text: 'Купить тетрадь' },
  { id: 2, text: 'Сделать домашку по информатике' }
];

// Двоеточие в пути (:id) означает динамический параметр — Express запишет значение из URL в req.params.id
app.get('/notes/:id', function (req, res) {
  // 1. Забираем номер заметки из адреса URL (например, из /notes/1 получим '1')
  const noteId = req.params.id;

  // 2. Ищем нужную заметку в массиве notes
  // Используем ==, потому что из URL приходит строка '1', а в массиве id хранится как число 1
  let foundNote = null;
  notes.forEach(function (note) {
    if (note.id == noteId) {
      foundNote = note;
    }
  });

  // 3. Если заметка не нашлась — формируем объект ошибки и отправляем статус 404 (Не найдено)
  if (!foundNote) {
    const notFoundResponse = { error: 'Заметка не найдена' };
    return res.status(404).json(notFoundResponse);
  }

  // 4. Отправляем найденную заметку клиенту в формате JSON
  return res.json(foundNote);
});

app.listen(4011, function () {
  console.log('Откройте: http://localhost:4011/notes/1');
});
