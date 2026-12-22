// СмартОфис — Роутер комнат (/api/rooms/*)
// СВЯЗЬ С ФРОНТЕНДОМ:
//   GET /api/rooms     -> вызывается в frontend/js/catalog.js (initCatalog) и frontend/js/booking.js (список комнат в <select>)
//   GET /api/rooms/:id -> вызывается в frontend/js/catalog.js (initRoomDetails для страницы frontend/pages/room-details.html)

// express — веб-фреймворк; express.Router() создаёт отдельный роутер для раздела /api/rooms
const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

router.get('/', roomController.getAll);
router.get('/:id', roomController.getById);

module.exports = router;
