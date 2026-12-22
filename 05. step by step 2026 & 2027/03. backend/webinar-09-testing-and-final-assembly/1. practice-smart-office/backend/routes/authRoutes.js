// СмартОфис — Роутер авторизации (/api/auth/*)
// СВЯЗЬ С ФРОНТЕНДОМ:
//   POST /api/auth/register -> вызывается из frontend/js/auth.js (initRegisterForm, страница frontend/pages/register.html)
//   POST /api/auth/login    -> вызывается из frontend/js/auth.js (initLoginForm, страница frontend/pages/login.html)
//   POST /api/auth/logout   -> вызывается из frontend/js/navigation.js (кнопка «Выйти» в шапке)
//   GET  /api/auth/check    -> вызывается из frontend/js/navigation.js, frontend/js/booking.js и frontend/js/my-bookings.js

// express — веб-фреймворк; express.Router() создаёт отдельный мини-роутер для группы маршрутов
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.get('/check', authController.check);

module.exports = router;
