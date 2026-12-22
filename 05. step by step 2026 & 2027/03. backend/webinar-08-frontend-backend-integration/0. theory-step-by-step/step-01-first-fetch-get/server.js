// Шаг 1: Сервер с GET-маршрутом для первого запроса fetch() из браузера
// express — веб-фреймворк для создания HTTP-сервера и API
const express = require('express');
// path — встроенный модуль Node.js для корректного построения путей к папкам в любой ОС
const path = require('path');

const app = express();
// app.use(express.static(...)) — раздаёт HTML-страницу из папки public/ по адресу http://localhost:4041
// СВЯЗЬ С ФРОНТЕНДОМ: открывает клиентскую страницу public/index.html
app.use(express.static(path.join(__dirname, 'public')));

// СВЯЗЬ С ФРОНТЕНДОМ: этот маршрут вызывается через fetch('/api/fruits') в файле public/index.html
app.get('/api/fruits', function (req, res) {
  // 1. Формируем массив с данными о фруктах для ответа клиенту
  const fruitsList = [
    { id: 1, name: 'Яблоко', price: 120 },
    { id: 2, name: 'Манго', price: 290 },
    { id: 3, name: 'Груша', price: 150 }
  ];

  // 2. Отправляем готовый массив браузеру в формате JSON
  return res.json(fruitsList);
});

app.listen(4041, function () {
  console.log('Откройте мини-пример fetch GET: http://localhost:4041');
});
