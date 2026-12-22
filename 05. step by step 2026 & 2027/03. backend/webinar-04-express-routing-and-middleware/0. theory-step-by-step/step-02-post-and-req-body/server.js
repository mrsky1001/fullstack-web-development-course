// Шаг 2: Приём JSON через POST и app.use(express.json())
// Запуск: node server.js → http://localhost:4012/notes

// express — веб-фреймворк для создания сервера и обработки HTTP-запросов
const express = require('express');
const app = express();

// app.use(express.json()) — встроенный middleware Express: читает JSON из тела входящих POST-запросов
// и превращает его в обычный JS-объект req.body. Без этой строки req.body будет undefined!
app.use(express.json());

const notes = [
  { id: 1, text: 'Первая заметка' }
];

app.get('/notes', function (req, res) {
  return res.json(notes);
});

// app.post(...) — обрабатывает запросы на создание новых данных
app.post('/notes', function (req, res) {
  // 1. Забираем текст заметки из тела POST-запроса (req.body)
  const text = req.body.text;

  // 2. Проверяем, что текст заметки не пустой
  if (!text) {
    const errorResponse = { error: 'Текст заметки не может быть пустым' };
    return res.status(400).json(errorResponse);
  }

  // 3. Собираем объект новой заметки и добавляем его в массив notes
  const newNote = {
    id: notes.length + 1,
    text: text
  };
  notes.push(newNote);

  // 4. Отправляем статус 201 Created (успешно создано) и созданную заметку
  return res.status(201).json(newNote);
});

app.listen(4012, function () {
  console.log('Список заметок: http://localhost:4012/notes');
});
