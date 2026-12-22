// СмартОфис — Контроллер бронирований (MVC — Controller)
// Вебинар 6: CRUD-операции в MySQL (тестовый userId = 1, сессии добавляются на Вебинаре 7)
// СВЯЗЬ С БД: работает с таблицами bookings и rooms (database/schema.sql)
// СВЯЗЬ С РОУТАМИ: подключается в backend/routes/bookingRoutes.js
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 метод create подключим в frontend/js/booking.js, а просмотр и удаление — в frontend/js/my-bookings.js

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

// GET /api/bookings — получить список бронирований из MySQL
exports.getAll = async function (req, res) {
  try {
    // 1. Загружаем все бронирования вместе с названием и фото комнаты через JOIN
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
       ORDER BY b.createdAt DESC, b.id DESC`
    );
    const bookings = queryResult[0];

    // 2. Отправляем массив бронирований клиенту в формате JSON
    return res.json(bookings);
  } catch (err) {
    console.error('Ошибка получения бронирований:', err);
    const serverErrorResponse = { error: 'Ошибка сервера при загрузке бронирований' };
    return res.status(500).json(serverErrorResponse);
  }
};

// POST /api/bookings — создать бронирование в MySQL
// СВЯЗЬ С ФРОНТЕНДОМ: поля roomId, bookingDate, hours, comment будет отправлять форма в frontend/js/booking.js
exports.create = async function (req, res) {
  try {
    // 1. Забираем данные заявки из тела запроса (req.body)
    // Пока используем тестового пользователя admin (id = 1). На Вебинаре 7 заменим на req.session.userId!
    const userId = 1;
    const roomId = Number(req.body.roomId);
    const bookingDate = req.body.bookingDate;
    const hours = Number(req.body.hours);
    const comment = req.body.comment;

    // 2. Проверяем, что пользователь выбрал комнату, указал дату не в прошлом и корректное число часов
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

    // 3. Ищем выбранную комнату в базе данных MySQL, чтобы узнать её реальную цену
    const roomsResult = await db.query('SELECT id, name, price FROM rooms WHERE id = ?', [roomId]);
    const rooms = roomsResult[0];
    if (rooms.length === 0) {
      const notFoundResponse = { error: 'Выбранная комната не найдена' };
      return res.status(404).json(notFoundResponse);
    }

    // 4. Считаем итоговую стоимость на сервере и подготавливаем комментарий (null, если его не указали)
    const room = rooms[0];
    const totalPrice = room.price * hours;

    let commentValue = null;
    if (comment) {
      commentValue = comment;
    }

    // 5. Сохраняем новую заявку в таблицу bookings в MySQL
    const insertResult = await db.query(
      `INSERT INTO bookings (userId, roomId, bookingDate, hours, totalPrice, comment)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, roomId, bookingDate, hours, totalPrice, commentValue]
    );
    const result = insertResult[0];

    // 6. Формируем объект успешного ответа и отправляем его со статусом 201 (Создано)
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

// DELETE /api/bookings/:id — удалить бронирование по ID
// СВЯЗЬ С ФРОНТЕНДОМ: будет вызываться кнопкой «Отменить» в frontend/js/my-bookings.js
exports.remove = async function (req, res) {
  try {
    // 1. Забираем номер бронирования из адреса URL (req.params.id)
    const bookingId = Number(req.params.id);

    // 2. Проверяем, что переданный номер положительный
    if (!bookingId || bookingId <= 0) {
      const errorResponse = { error: 'Некорректный номер бронирования' };
      return res.status(400).json(errorResponse);
    }

    // 3. Удаляем запись из таблицы bookings в MySQL
    const deleteResult = await db.query('DELETE FROM bookings WHERE id = ?', [bookingId]);
    const result = deleteResult[0];

    // 4. Если ни одна строка не удалилась (affectedRows === 0) — такой заявки нет, возвращаем 404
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
