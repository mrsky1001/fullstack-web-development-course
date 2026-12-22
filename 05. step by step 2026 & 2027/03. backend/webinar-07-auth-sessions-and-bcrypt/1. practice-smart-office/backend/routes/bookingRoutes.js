// СмартОфис — Роутер бронирований (/api/bookings/*)
// Все маршруты защищены authMiddleware (без активной сессии возвращают 401 Unauthorized)
// СВЯЗЬ С ФРОНТЕНДОМ:
//   POST   /api/bookings     -> вызывается в frontend/js/booking.js (форма на frontend/pages/booking.html)
//   GET    /api/bookings/my  -> вызывается в frontend/js/my-bookings.js (список на frontend/pages/my-bookings.html)
//   DELETE /api/bookings/:id -> вызывается в frontend/js/my-bookings.js (кнопка «Отменить»)

// express — веб-фреймворк; express.Router() создаёт отдельный роутер для раздела /api/bookings
const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');

// authMiddleware передаётся вторым аргументом: Express запустит его ДО контроллера
router.post('/', authMiddleware, bookingController.create);
router.get('/my', authMiddleware, bookingController.getMyBookings);
router.delete('/:id', authMiddleware, bookingController.remove);

module.exports = router;
