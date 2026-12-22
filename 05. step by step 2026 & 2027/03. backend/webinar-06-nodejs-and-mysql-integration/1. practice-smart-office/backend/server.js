// СмартОфис — Вебинар 6: Подключение MySQL и Node.js (server.js)

// express — веб-фреймворк для создания сервера, маршрутов и middleware
const express = require('express');
// cors — библиотека для настройки политики CORS (разрешает браузеру отправлять запросы и cookie на API)
const cors = require('cors');
// path — встроенный модуль Node.js для безопасной склейки путей к файлам под любую ОС
const path = require('path');

// Подключаем пул MySQL (backend/config/db.js) и роутеры API
const db = require('./config/db');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
// process.env.PORT — порт из переменных окружения ОС/хостинга; при локальном запуске берётся 3000
const PORT = process.env.PORT || 3000;

// express.json() — разбирает JSON из тела входящих POST-запросов и сохраняет в req.body
app.use(express.json());
// cors(...) — разрешает запросы с указанных адресов (origin); credentials: true разрешает пересылку cookie
// СВЯЗЬ С ФРОНТЕНДОМ: на клиенте в fetch() также указываем credentials: 'include' (см. frontend/js/auth.js, booking.js, my-bookings.js)
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

// express.static(...) — раздаёт готовые файлы сайта (HTML, CSS, JS, картинки) из соседней папки frontend/
// СВЯЗЬ С ФРОНТЕНДОМ: благодаря этой строке открываются frontend/index.html и frontend/pages/*.html на http://localhost:3000
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Проверка работы сервера и подключения к MySQL (SELECT 1)
app.get('/api/health', async function (req, res) {
  try {
    // 1. Отправляем простой тестовый запрос в MySQL
    await db.query('SELECT 1');

    // 2. Формируем объект успешного ответа и отправляем клиенту
    const healthResponse = {
      status: 'ok',
      database: 'connected'
    };
    return res.json(healthResponse);
  } catch (err) {
    console.error('Ошибка проверки БД:', err);
    const errorResponse = {
      status: 'error',
      error: 'Нет подключения к MySQL'
    };
    return res.status(500).json(errorResponse);
  }
});

// Подключаем роутеры, читающие реальные данные из MySQL (database/schema.sql и database/seed.sql)
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 подключим /api/rooms в frontend/js/catalog.js и frontend/js/booking.js
app.use('/api/rooms', roomRoutes);
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 подключим /api/bookings в frontend/js/booking.js и frontend/js/my-bookings.js
app.use('/api/bookings', bookingRoutes);

app.listen(PORT, function () {
  console.log('Сервер СмартОфис (Вебинар 6) запущен: http://localhost:' + PORT);
});
