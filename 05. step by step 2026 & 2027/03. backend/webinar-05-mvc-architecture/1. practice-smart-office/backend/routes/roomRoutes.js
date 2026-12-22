// СмартОфис — Роутер комнат (MVC — Routes)
// Маршруты только связывают URL с методами roomController
// СВЯЗЬ С ФРОНТЕНДОМ: вызываются через fetch('/api/rooms') и fetch('/api/rooms/:id') в frontend/js/catalog.js и frontend/js/booking.js

// express — веб-фреймворк; express.Router() создаёт отдельный роутер для раздела /api/rooms
const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

// GET /api/rooms — список всех комнат
router.get('/', roomController.getAll);

// GET /api/rooms/:id — одна комната по ID
router.get('/:id', roomController.getById);

module.exports = router;
