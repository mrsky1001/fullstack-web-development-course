// Шаг 3: Отправка JSON и HTTP-статусов 200 / 404 на чистом Node.js
// Запуск: node server.js → откройте http://localhost:4002/api/weather

// http — встроенный модуль Node.js для создания HTTP-сервера без сторонних библиотек
const http = require('http');

// http.createServer(...) — создаёт сервер; функция-обработчик (req, res) запускается при каждом запросе клиента
const server = http.createServer(function (req, res) {
  // res.setHeader(...) — сообщает браузеру, что в ответе придёт JSON в кодировке UTF-8
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  // 1. Проверяем, какой адрес (URL) запросил браузер
  if (req.url === '/api/weather') {
    res.statusCode = 200; // 200 OK — запрос успешен
    // Формируем объект ответа с данными о погоде
    const weatherResponse = {
      city: 'Казань',
      temp: 22,
      sunny: true
    };
    // JSON.stringify(...) — превращает JS-объект в текстовую JSON-строку для отправки по сети
    const weatherJson = JSON.stringify(weatherResponse);
    res.end(weatherJson);
    return;
  }

  // 2. Если адрес не совпал ни с одним известным маршрутом — формируем объект ошибки и отдаём 404
  res.statusCode = 404;
  const notFoundResponse = { error: 'Маршрут не найден' };
  const notFoundJson = JSON.stringify(notFoundResponse);
  res.end(notFoundJson);
});

// Запускаем сервер на порту 4002
server.listen(4002, function () {
  console.log('Проверка JSON API: http://localhost:4002/api/weather');
});
