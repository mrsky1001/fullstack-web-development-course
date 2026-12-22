// Шаг 2: Сервер с приёмом JSON через POST-запрос
// express — веб-фреймворк для создания сервера
const express = require('express');
// path — встроенный модуль Node.js для склейки путей к файлам
const path = require('path');

const app = express();
// app.use(express.json()) — разбирает JSON из тела POST-запроса и кладёт его в req.body
app.use(express.json());
// app.use(express.static(...)) — отдаёт браузеру клиентскую страницу из папки public/
// СВЯЗЬ С ФРОНТЕНДОМ: открывает страницу public/index.html на http://localhost:4042
app.use(express.static(path.join(__dirname, 'public')));

const items = ['Тетрадь', 'Ручка'];

app.get('/api/items', function (req, res) {
  return res.json(items);
});

// СВЯЗЬ С ФРОНТЕНДОМ: сюда отправляется POST-запрос из формы в файле public/index.html
app.post('/api/items', function (req, res) {
  // 1. Забираем название предмета из тела POST-запроса (req.body)
  const title = req.body.title;

  // 2. Проверяем, что поле не пустое
  if (!title) {
    const errorResponse = { error: 'Введите название предмета' };
    return res.status(400).json(errorResponse);
  }

  // 3. Добавляем предмет в общий массив
  items.push(title);

  // 4. Формируем объект успешного ответа и отправляем его со статусом 201 (создано)
  const successResponse = {
    message: 'Добавлено!',
    items: items
  };
  return res.status(201).json(successResponse);
});

app.listen(4042, function () {
  console.log('Откройте мини-пример fetch POST: http://localhost:4042');
});
