// СмартОфис — Роутер бронирований (MVC — Routes)
// Маршруты только связывают URL с методами bookingController
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 POST подключим в frontend/js/booking.js, а GET и DELETE — в frontend/js/my-bookings.js

// express — веб-фреймворк; express.Router() создаёт отдельный роутер для раздела /api/bookings
const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// GET /api/bookings — список всех бронирований
router.get('/', bookingController.getAll);

// POST /api/bookings — создать бронирование
router.post('/', bookingController.create);

// DELETE /api/bookings/:id — отменить бронирование
router.delete('/:id', bookingController.remove);

module.exports = router;
