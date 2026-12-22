// СмартОфис — Контроллер бронирований (MVC — Controller)
// Методы: create, getMyBookings, remove (с привязкой к req.session.userId)
// СВЯЗЬ С БД: работает с таблицами bookings и rooms (database/schema.sql)
// СВЯЗЬ С РОУТАМИ: подключается в backend/routes/bookingRoutes.js (защищён через backend/middleware/authMiddleware.js)
// СВЯЗЬ С ФРОНТЕНДОМ:
//   create        (POST /api/bookings)      -> вызывается в frontend/js/booking.js (frontend/pages/booking.html)
//   getMyBookings (GET /api/bookings/my)    -> вызывается в frontend/js/my-bookings.js (frontend/pages/my-bookings.html)
//   remove        (DELETE /api/bookings/:id)-> вызывается в frontend/js/my-bookings.js (кнопка «Отменить»)

// Подключаем пул MySQL с поддержкой async/await (см. backend/config/db.js)
const db = require('../config/db');

// Вспомогательная функция: получаем сегодняшнюю дату в виде строки 'YYYY-MM-DD' (например, '2026-12-25')
function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  let month = now.getMonth() + 1; // В JavaScript месяцы считаются с 0, поэтому прибавляем 1
  let day = now.getDate();

  // Если месяц или день меньше 10, дописываем впереди ноль (например, 5 превращаем в '05')
  if (month < 10) {
    month = '0' + month;
  }
  if (day < 10) {
    day = '0' + day;
  }

  return year + '-' + month + '-' + day;
}

// POST /api/bookings — создать бронирование для текущего пользователя
// СВЯЗЬ С ФРОНТЕНДОМ: поля roomId, bookingDate, hours, comment отправляются из frontend/js/booking.js
exports.create = async function (req, res) {
  try {
    // 1. Берём userId ТОЛЬКО из серверной сессии (а не из req.body), чтобы никто не оформил заявку от чужого имени
    const userId = req.session.userId;

    // 2. Забираем данные заявки из тела запроса (req.body)
    const roomId = Number(req.body.roomId);
    const bookingDate = req.body.bookingDate;
    const hours = Number(req.body.hours);
    const comment = req.body.comment;

    // 3. Проверяем, что выбрана комната, дата не в прошлом и указано от 1 до 24 часов
    if (!roomId || roomId <= 0) {
      const errorResponse = { error: 'Выберите корректную комнату' };
      return res.status(400).json(errorResponse);
    }

    if (!bookingDate) {
      const errorResponse = { error: 'Укажите дату бронирования' };
      return res.status(400).json(errorResponse);
    }

    if (bookingDate < getTodayString()) {
      const errorResponse = { error: 'Дата бронирования не может быть в прошлом' };
      return res.status(400).json(errorResponse);
    }

    if (!hours || hours < 1 || hours > 24) {
      const errorResponse = { error: 'Количество часов должно быть от 1 до 24' };
      return res.status(400).json(errorResponse);
    }

    // 4. Ищем выбранную комнату в MySQL, чтобы получить её актуальную цену
    const roomsResult = await db.query('SELECT id, name, price FROM rooms WHERE id = ?', [roomId]);
    const rooms = roomsResult[0];
    if (rooms.length === 0) {
      const notFoundResponse = { error: 'Выбранная комната не найдена' };
      return res.status(404).json(notFoundResponse);
    }

    // 5. Итоговую стоимость всегда считаем на сервере; пустой комментарий сохраняем как null
    const room = rooms[0];
    const totalPrice = room.price * hours;

    let commentValue = null;
    if (comment) {
      commentValue = comment;
    }

    // 6. Записываем новую заявку в таблицу bookings в MySQL
    const insertResult = await db.query(
      `INSERT INTO bookings (userId, roomId, bookingDate, hours, totalPrice, comment)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, roomId, bookingDate, hours, totalPrice, commentValue]
    );
    const result = insertResult[0];

    // 7. Формируем объект успешного ответа и отправляем со статусом 201 (Создано)
    const successResponse = {
      message: 'Бронирование создано',
      bookingId: result.insertId,
      roomName: room.name,
      totalPrice: totalPrice
    };
    return res.status(201).json(successResponse);
  } catch (err) {
    console.error('Ошибка создания бронирования:', err);
    const serverErrorResponse = { error: 'Ошибка сервера при создании бронирования' };
    return res.status(500).json(serverErrorResponse);
  }
};

// GET /api/bookings/my — бронирования только текущего пользователя
// СВЯЗЬ С ФРОНТЕНДОМ: список рисуется карточками в frontend/js/my-bookings.js (renderBookings)
exports.getMyBookings = async function (req, res) {
  try {
    // 1. Берём ID вошедшего пользователя из серверной сессии
    const userId = req.session.userId;

    // 2. Загружаем заявки этого пользователя вместе с данными комнат (JOIN rooms)
    // DATE_FORMAT(..., '%Y-%m-%d') отдаёт дату чистой строкой '2026-12-25' без сдвига часового пояса
    const queryResult = await db.query(
      `SELECT
         b.id,
         b.userId,
         b.roomId,
         DATE_FORMAT(b.bookingDate, '%Y-%m-%d') AS bookingDate,
         b.hours,
         b.totalPrice,
         b.comment,
         b.createdAt,
         r.name,
         r.image,
         r.price AS pricePerHour
       FROM bookings b
       JOIN rooms r ON b.roomId = r.id
       WHERE b.userId = ?
       ORDER BY b.createdAt DESC, b.id DESC`,
      [userId]
    );
    const bookings = queryResult[0];

    // 3. Отправляем массив заявок клиенту в формате JSON
    return res.json(bookings);
  } catch (err) {
    console.error('Ошибка получения бронирований:', err);
    const serverErrorResponse = { error: 'Ошибка сервера при загрузке бронирований' };
    return res.status(500).json(serverErrorResponse);
  }
};

// DELETE /api/bookings/:id — отменить только собственное бронирование
// СВЯЗЬ С ФРОНТЕНДОМ: вызывается по клику на кнопку «Отменить» в frontend/js/my-bookings.js (cancelBookingById)
exports.remove = async function (req, res) {
  try {
    // 1. Забираем ID пользователя из сессии и номер бронирования из адреса URL (req.params.id)
    const userId = req.session.userId;
    const bookingId = Number(req.params.id);

    // 2. Проверяем, что переданный номер положительный
    if (!bookingId || bookingId <= 0) {
      const errorResponse = { error: 'Некорректный номер бронирования' };
      return res.status(400).json(errorResponse);
    }

    // 3. Удаляем заявку в MySQL (двойное условие WHERE id = ? AND userId = ? не даёт удалить чужую заявку)
    const deleteResult = await db.query(
      'DELETE FROM bookings WHERE id = ? AND userId = ?',
      [bookingId, userId]
    );
    const result = deleteResult[0];

    // 4. Если ни одна строка не удалилась — заявка не найдена, возвращаем 404
    if (result.affectedRows === 0) {
      const notFoundResponse = { error: 'Бронирование не найдено' };
      return res.status(404).json(notFoundResponse);
    }

    // 5. Формируем объект подтверждения и отправляем клиенту
    const successResponse = { message: 'Бронирование отменено' };
    return res.json(successResponse);
  } catch (err) {
    console.error('Ошибка отмены бронирования:', err);
    const serverErrorResponse = { error: 'Ошибка сервера при отмене бронирования' };
    return res.status(500).json(serverErrorResponse);
  }
};
