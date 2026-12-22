// СмартОфис — Вебинар 4: Маршрутизация и Middleware (server.js)

// express — веб-фреймворк для создания HTTP-сервера, маршрутов и middleware
const express = require('express');
// path — встроенный модуль Node.js для правильного построения путей к папкам под любую ОС
const path = require('path');

// Подключаем собственный middleware и файлы маршрутов из нашего проекта
const loggerMiddleware = require('./middleware/loggerMiddleware');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

// Создаём приложение Express
const app = express();

// process.env.PORT — порт из переменных окружения ОС/хостинга; если не задан, используем 3000
const PORT = process.env.PORT || 3000;

// === Middleware (промежуточные обработчики, выполняются до маршрутов) ===

// 1. express.json() — встроенный middleware Express: читает JSON из тела POST-запроса и кладёт объект в req.body
app.use(express.json());

// 2. Собственный логгер каждого запроса (см. backend/middleware/loggerMiddleware.js)
app.use(loggerMiddleware);

// 3. express.static(...) — раздаёт HTML, CSS, JS и изображения из соседней папки frontend/ по HTTP
// СВЯЗЬ С ФРОНТЕНДОМ: открывает frontend/index.html и страницы frontend/pages/*.html на http://localhost:3000
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

// === Маршруты API ===
app.get('/api/health', function (req, res) {
  // Формируем объект ответа для проверки работоспособности сервера
  const healthResponse = {
    status: 'ok',
    message: 'Сервер СмартОфис работает (Вебинар 4: Router + Middleware)'
  };
  return res.json(healthResponse);
});

// Подключаем роутеры с общими префиксами URL
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 клиент начнёт вызывать /api/rooms в frontend/js/catalog.js и frontend/js/booking.js
app.use('/api/rooms', roomRoutes);
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 клиент начнёт вызывать /api/bookings в frontend/js/booking.js и frontend/js/my-bookings.js
app.use('/api/bookings', bookingRoutes);

// Запускаем сервер на порту PORT
app.listen(PORT, function () {
  console.log('Сервер СмартОфис (Вебинар 4) запущен: http://localhost:' + PORT);
});
