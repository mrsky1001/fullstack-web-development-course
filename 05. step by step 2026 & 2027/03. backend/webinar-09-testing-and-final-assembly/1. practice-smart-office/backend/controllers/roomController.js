// СмартОфис — Контроллер офисных комнат (MVC — Controller)
// СВЯЗЬ С БД: читает таблицы rooms, room_equipment и equipment (database/schema.sql)
// СВЯЗЬ С РОУТАМИ: подключается в backend/routes/roomRoutes.js
// СВЯЗЬ С ФРОНТЕНДОМ:
//   getAll  (GET /api/rooms)     -> вызывается в frontend/js/catalog.js (initCatalog) и frontend/js/booking.js
//   getById (GET /api/rooms/:id) -> вызывается в frontend/js/catalog.js (initRoomDetails)

// Подключаем пул MySQL с поддержкой async/await (см. backend/config/db.js)
const db = require('../config/db');

// Общий SQL-запрос: склеиваем оснащение комнаты из таблиц room_equipment и equipment через GROUP_CONCAT.
// COALESCE(..., '') заменяет NULL на пустую строку, если у комнаты пока нет оснащения.
const ROOMS_SELECT_SQL = `
  SELECT
    r.id,
    r.name,
    r.description,
    r.price,
    r.capacity,
    r.area,
    r.image,
    r.isPopular,
    r.createdAt,
    COALESCE(GROUP_CONCAT(e.name ORDER BY e.name SEPARATOR ', '), '') AS equipment
  FROM rooms r
  LEFT JOIN room_equipment re ON re.roomId = r.id
  LEFT JOIN equipment e ON e.id = re.equipmentId
`;

// GET /api/rooms — вернуть список всех комнат с их оснащением
exports.getAll = async function (req, res) {
  try {
    // 1. Выполняем SQL-запрос к MySQL: db.query возвращает массив [строки, метаданные], берём [0]
    const queryResult = await db.query(ROOMS_SELECT_SQL + ' GROUP BY r.id ORDER BY r.id');
    const rooms = queryResult[0];

    // 2. Отправляем массив всех комнат клиенту в формате JSON
    return res.json(rooms);
  } catch (err) {
    console.error('Ошибка получения комнат:', err);
    const serverErrorResponse = { error: 'Ошибка сервера при загрузке комнат' };
    return res.status(500).json(serverErrorResponse);
  }
};

// GET /api/rooms/:id — вернуть одну комнату по ID из адреса URL (req.params.id)
exports.getById = async function (req, res) {
  try {
    // 1. Забираем ID комнаты из адреса URL (например, из /api/rooms/1 получим '1')
    const roomId = Number(req.params.id);

    // 2. Проверяем, что переданный ID положительный (не 0 и не отрицательное число)
    if (!roomId || roomId <= 0) {
      const errorResponse = { error: 'Некорректный ID комнаты' };
      return res.status(400).json(errorResponse);
    }

    // 3. Ищем комнату в MySQL по её ID (знак «?» защищает от SQL-инъекций)
    const queryResult = await db.query(
      ROOMS_SELECT_SQL + ' WHERE r.id = ? GROUP BY r.id',
      [roomId]
    );
    const rooms = queryResult[0];

    // 4. Если база вернула пустой массив — комнаты с таким ID нет, отправляем 404
    if (rooms.length === 0) {
      const notFoundResponse = { error: 'Комната не найдена' };
      return res.status(404).json(notFoundResponse);
    }

    // 5. Отправляем найденную комнату (первый элемент массива rooms[0]) клиенту
    const foundRoom = rooms[0];
    return res.json(foundRoom);
  } catch (err) {
    console.error('Ошибка получения комнаты:', err);
    const serverErrorResponse = { error: 'Ошибка сервера при загрузке комнаты' };
    return res.status(500).json(serverErrorResponse);
  }
};
