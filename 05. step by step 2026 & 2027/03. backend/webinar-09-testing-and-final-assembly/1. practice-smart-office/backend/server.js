// СмартОфис — Вебинар 9: Итоговая fullstack-сборка (server.js)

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

// Создаём приложение Express
const app = express();

// process.env.PORT — переменная окружения, которую может задать хостинг или ОС.
// Если она не задана (при локальном запуске на компьютере), берём порт 3000.
const PORT = process.env.PORT || 3000;

// === Middleware (промежуточные обработчики, выполняются до маршрутов) ===

// 1. express.json() — разбирает JSON из тела входящих POST-запросов и кладёт объект в req.body
app.use(express.json());

// 2. cors(...) — разрешает запросы к API с указанных адресов; credentials: true разрешает передачу cookie
// СВЯЗЬ С ФРОНТЕНДОМ: чтобы cookie сессии передавались, в fetch() на клиенте нужно указывать credentials: 'include'
// (см. frontend/js/auth.js, frontend/js/navigation.js, frontend/js/booking.js, frontend/js/my-bookings.js)
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

// 3. session(...) — подключает серверные сессии (req.session) и cookie connect.sid
app.use(session({
  secret: 'smartoffice-secret-key-2026', // Ключ для криптографической подписи cookie
  resave: false,                         // Не пересохранять сессию, если она не менялась
  saveUninitialized: false,              // Не создавать пустую сессию для неавторизованных гостей
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,         // Срок жизни cookie — 24 часа (в миллисекундах)
    httpOnly: true,                      // Защита от XSS: клиентский JS не может прочитать cookie
    sameSite: 'lax',                     // Защита от CSRF при переходе с чужих сайтов
    secure: false                        // false — для локального HTTP; на боевом HTTPS ставят true
  }
}));

// 4. express.static(...) — отдаёт браузеру готовые файлы сайта (HTML, CSS, JS, картинки) из папки frontend/
// СВЯЗЬ С ФРОНТЕНДОМ: благодаря этой строке на http://localhost:3000 открываются frontend/index.html и frontend/pages/*.html
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

// === Маршруты API ===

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

// СВЯЗЬ С ФРОНТЕНДОМ:
//   /api/auth     -> вызывается в frontend/js/auth.js (register, login) и frontend/js/navigation.js (check, logout)
//   /api/rooms    -> вызывается в frontend/js/catalog.js (каталог, описание) и frontend/js/booking.js (выбор комнаты)
//   /api/bookings -> вызывается в frontend/js/booking.js (создание) и frontend/js/my-bookings.js (список и отмена)
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);

// Запускаем веб-сервер на порту PORT
app.listen(PORT, function () {
  console.log('Сервер СмартОфис (Итоговая сборка) запущен: http://localhost:' + PORT);
});
