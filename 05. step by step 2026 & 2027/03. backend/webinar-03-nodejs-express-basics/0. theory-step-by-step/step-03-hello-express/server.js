// Шаг 3: Минимальный сервер на Express
// Запуск: node server.js → откройте http://localhost:4003/hello

// express — веб-фреймворк (устанавливается через npm install express), заменяет ручную работу с модулем http
const express = require('express');
// Создаём экземпляр приложения Express — через него мы описываем все маршруты и настройки сервера
const app = express();

// app.get(путь, обработчик) — регистрирует обработчик для GET-запросов по адресу /hello
app.get('/hello', function (req, res) {
  // 1. Формируем объект ответа в отдельной константе, чтобы сразу видеть, что отправится клиенту
  const greetingResponse = {
    greeting: 'Привет из Express!',
    easy: true
  };

  // 2. res.json(...) — сам превращает объект в JSON, выставляет заголовок Content-Type и отправляет ответ клиенту
  return res.json(greetingResponse);
});

// app.listen(порт, колбэк) — запускает сервер на порту 4003
app.listen(4003, function () {
  console.log('Сервер запущен: http://localhost:4003/hello');
});
