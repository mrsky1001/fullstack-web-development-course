// Шаг 4: Раздача папки public/ с HTML-страницей и API на одном порту
// Запуск: node server.js → откройте http://localhost:4004

// express — веб-фреймворк для создания сервера и API
const express = require('express');
// path — встроенный модуль Node.js для правильной склейки путей к файлам в любой ОС (Windows \ и Linux /)
const path = require('path');

// Создаём приложение Express
const app = express();

// path.join(__dirname, 'public') — строит точный путь к папке public рядом с этим файлом server.js.
// app.use(express.static(...)) — встроенный middleware Express: автоматически отдаёт браузеру
// готовые файлы (HTML, CSS, JS, картинки) из указанной папки.
// СВЯЗЬ С ФРОНТЕНДОМ: именно благодаря этой строке по адресу http://localhost:4004 открывается файл public/index.html.
app.use(express.static(path.join(__dirname, 'public')));

// И на этом же сервере работает JSON-маршрут
// СВЯЗЬ С ФРОНТЕНДОМ: ссылка на /api/time указана в файле public/index.html
app.get('/api/time', function (req, res) {
  // 1. Получаем текущее время сервера в виде понятной строки
  const currentTime = new Date().toLocaleTimeString('ru-RU');

  // 2. Формируем объект ответа и отправляем его браузеру в формате JSON
  const timeResponse = {
    serverTime: currentTime
  };
  return res.json(timeResponse);
});

// Запускаем сервер на порту 4004
app.listen(4004, function () {
  console.log('Откройте страницу: http://localhost:4004');
  console.log('Откройте JSON API: http://localhost:4004/api/time');
});
