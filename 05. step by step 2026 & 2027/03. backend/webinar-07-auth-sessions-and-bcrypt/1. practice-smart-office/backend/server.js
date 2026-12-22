// СмартОфис — Вебинар 7: Сервер с сессиями и авторизацией (server.js)

// express — веб-фреймворк (из node_modules) для создания сервера, маршрутов и middleware
const express = require('express');
// express-session — библиотека для серверных сессий (хранит данные входа в req.session и выдаёт cookie connect.sid)
const session = require('express-session');
// cors — библиотека настройки CORS (разрешает браузеру отправлять запросы и cookie к нашему API)
const cors = require('cors');
// path — встроенный модуль Node.js для безопасной склейки путей к файлам в любой ОС
const path = require('path');

// Подключаем базу данных (backend/config/db.js) и три роутера API (MVC — Routes)
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const roomRoutes = require('./routes/roomRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
// process.env.PORT — порт из переменных окружения ОС/хостинга; если не задан, берём 3000
const PORT = process.env.PORT || 3000;

// 1. express.json() — разбирает JSON из тела входящих POST-запросов и кладёт объект в req.body
app.use(express.json());

// 2. cors(...) — разрешает запросы к API и передачу cookie (credentials: true)
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 в fetch() клиента обязательно добавим credentials: 'include'
// (см. frontend/js/auth.js, frontend/js/navigation.js, frontend/js/booking.js, frontend/js/my-bookings.js)
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

// 3. session(...) — подключает серверные сессии (req.session) и cookie connect.sid
app.use(session({
  secret: 'smartoffice-secret-key-2026', // Ключ для подписи cookie
  resave: false,                         // Не пересохранять неизменённую сессию
  saveUninitialized: false,              // Не создавать пустую сессию для гостей
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,         // Срок жизни cookie — 24 часа
    httpOnly: true,                      // Запретить чтение cookie из браузерного JS (защита от XSS)
    sameSite: 'lax',                     // Защита от CSRF
    secure: false                        // false — для локального HTTP
  }
}));

// 4. express.static(...) — отдаёт готовые HTML/CSS/JS/картинки из папки frontend/
// СВЯЗЬ С ФРОНТЕНДОМ: открывает frontend/index.html и страницы frontend/pages/*.html на http://localhost:3000
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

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

// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 переведём клиент на эти маршруты:
//   /api/auth     -> frontend/js/auth.js и frontend/js/navigation.js
//   /api/rooms    -> frontend/js/catalog.js и frontend/js/booking.js
//   /api/bookings -> frontend/js/booking.js и frontend/js/my-bookings.js
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);

app.listen(PORT, function () {
  console.log('Сервер СмартОфис (Вебинар 7) запущен: http://localhost:' + PORT);
});
