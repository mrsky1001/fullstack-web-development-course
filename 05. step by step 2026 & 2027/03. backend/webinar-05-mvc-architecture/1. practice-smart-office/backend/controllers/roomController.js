// СмартОфис — Контроллер офисных комнат (MVC — Controller)
// Вебинар 5: работа с данными из mockData (на Вебинаре 6 заменим на SQL-запросы к MySQL)
// СВЯЗЬ С РОУТАМИ: подключается в backend/routes/roomRoutes.js
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 ответы этих методов будет загружать frontend/js/catalog.js (каталог и карточка комнаты) и frontend/js/booking.js (<select>)
const mockData = require('../data/mockData');

// GET /api/rooms — получить список всех комнат
exports.getAll = function (req, res) {
  // Отправляем клиенту весь массив комнат в формате JSON
  return res.json(mockData.rooms);
};

// GET /api/rooms/:id — получить одну комнату по ID из адреса URL (req.params.id)
exports.getById = function (req, res) {
  // 1. Забираем ID комнаты из адреса URL (например, из /api/rooms/1 получим '1')
  const roomId = Number(req.params.id);

  // 2. Проверяем, что переданный ID положительный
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
};
