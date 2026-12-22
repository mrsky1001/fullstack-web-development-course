// СмартОфис — Вебинар 4: Роутер комнат (routes/roomRoutes.js)
// На этом шаге логика находится прямо в роутах (в Вебинаре 5 вынесем в контроллер MVC)
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 эти маршруты заменят локальный frontend/js/data.js —
// запросы fetch('/api/rooms') и fetch('/api/rooms/' + id) нужно будет добавить в frontend/js/catalog.js и frontend/js/booking.js.

// express — веб-фреймворк; нужен здесь для создания мини-роутера express.Router()
const express = require('express');
// express.Router() — встроенная функция Express для выноса группы маршрутов в отдельный файл
const router = express.Router();
// Временные тестовые данные комнат в оперативной памяти (см. backend/data/mockData.js)
const mockData = require('../data/mockData');

// GET /api/rooms — вернуть список всех комнат
// СВЯЗЬ С ФРОНТЕНДОМ: понадобится в frontend/js/catalog.js (каталог) и frontend/js/booking.js (список комнат в форме)
router.get('/', function (req, res) {
  // Отправляем клиенту весь массив комнат в формате JSON
  return res.json(mockData.rooms);
});

// GET /api/rooms/:id — вернуть одну комнату по ID из адреса URL (req.params.id)
// СВЯЗЬ С ФРОНТЕНДОМ: понадобится в frontend/js/catalog.js (initRoomDetails) для страницы frontend/pages/room-details.html
router.get('/:id', function (req, res) {
  // 1. Забираем ID комнаты из адреса URL (например, из /api/rooms/1 получим '1')
  const roomId = Number(req.params.id);

  // 2. Проверяем, что переданный ID положительный (не 0 и не отрицательное число)
  if (!roomId || roomId <= 0) {
    const errorResponse = { error: 'Некорректный ID комнаты' };
    return res.status(400).json(errorResponse);
  }

  // 3. Ищем комнату с таким ID в массиве mockData.rooms
  // Используем ==, потому что из URL приходит строка '1', а в массиве id хранится как число 1
  let foundRoom = null;
  mockData.rooms.forEach(function (room) {
    if (room.id == roomId) {
      foundRoom = room;
    }
  });

  // 4. Если комната не нашлась — формируем объект ошибки и отправляем статус 404 (Не найдено)
  if (!foundRoom) {
    const notFoundResponse = { error: 'Комната не найдена' };
    return res.status(404).json(notFoundResponse);
  }

  // 5. Отправляем найденную комнату клиенту в формате JSON
  return res.json(foundRoom);
});

// Экспортируем роутер, чтобы подключить его в backend/server.js через app.use('/api/rooms', roomRoutes)
module.exports = router;
