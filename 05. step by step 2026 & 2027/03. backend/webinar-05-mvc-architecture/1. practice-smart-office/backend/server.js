// СмартОфис — Вебинар 5: Архитектура MVC (server.js)

// express — веб-фреймворк для создания сервера, маршрутов и middleware
const express = require('express');
// path — встроенный модуль Node.js для безопасной склейки путей под Windows / Linux / macOS
const path = require('path');

// Подключаем middleware и файлы маршрутов (Routes -> Controllers)
const loggerMiddleware = require('./middleware/loggerMiddleware');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
// process.env.PORT — порт из переменных окружения ОС/хостинга; если не задан, используется 3000
const PORT = process.env.PORT || 3000;

// express.json() — разбирает JSON из тела POST-запросов и сохраняет в req.body
app.use(express.json());
// Логгер каждого входящего HTTP-запроса (см. backend/middleware/loggerMiddleware.js)
app.use(loggerMiddleware);
// express.static(...) — раздаёт HTML, CSS, JS и картинки из папки frontend/ на http://localhost:3000
// СВЯЗЬ С ФРОНТЕНДОМ: открывает frontend/index.html и все страницы frontend/pages/*.html
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Проверка работоспособности сервера (GET /api/health)
app.get('/api/health', function (req, res) {
  const healthResponse = {
    status: 'ok',
    message: 'Сервер СмартОфис работает (Вебинар 5: MVC)'
  };
  return res.json(healthResponse);
});

// СВЯЗЬ С ФРОНТЕНДОМ: эти API-маршруты подключим через fetch() на Вебинаре 8 в frontend/js/catalog.js, booking.js и my-bookings.js
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);

app.listen(PORT, function () {
  console.log('Сервер СмартОфис (Вебинар 5) запущен: http://localhost:' + PORT);
});
