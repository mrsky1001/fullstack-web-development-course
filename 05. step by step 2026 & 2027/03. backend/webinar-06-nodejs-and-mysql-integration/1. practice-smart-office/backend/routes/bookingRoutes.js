// СмартОфис — Роутер бронирований (Вебинар 6, пока без authMiddleware)
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 POST подключим в frontend/js/booking.js, а GET и DELETE — в frontend/js/my-bookings.js

// express — веб-фреймворк; express.Router() создаёт отдельный мини-роутер для /api/bookings
const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.get('/', bookingController.getAll);
router.post('/', bookingController.create);
router.delete('/:id', bookingController.remove);

module.exports = router;
