// Шаг 3: Собственный middleware-счётчик запросов
// Запуск: node server.js → http://localhost:4013/ping

// express — веб-фреймворк для создания сервера и промежуточных обработчиков (middleware)
const express = require('express');
const app = express();

let requestCount = 0;

// Middleware — промежуточная функция с 3 параметрами (req, res, next).
// Она выполняется ДО маршрутов. Вызов next() передаёт запрос следующему обработчику.
function counterMiddleware(req, res, next) {
  requestCount += 1;
  console.log('Запрос #' + requestCount + ': ' + req.method + ' ' + req.url);
  // Обязательно вызываем next(), иначе браузер будет бесконечно ждать ответа
  next();
}

// app.use(...) — подключает middleware ко всем входящим запросам сервера
app.use(counterMiddleware);

// Маршрут /ping — возвращает ответ сервера и общее количество полученных запросов
app.get('/ping', function (req, res) {
  // 1. Формируем объект ответа с результатом проверки и счётчиком запросов
  const pingResponse = {
    pong: true,
    totalRequests: requestCount
  };

  // 2. Отправляем готовый объект клиенту в формате JSON
  return res.json(pingResponse);
});

app.listen(4013, function () {
  console.log('Откройте: http://localhost:4013/ping');
});
