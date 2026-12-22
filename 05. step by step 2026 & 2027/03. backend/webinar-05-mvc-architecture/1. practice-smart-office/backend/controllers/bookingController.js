// СмартОфис — Контроллер бронирований (MVC — Controller)
// Вебинар 5: создание, просмотр и отмена на mockData (в стиле camelCase)
// СВЯЗЬ С РОУТАМИ: подключается в backend/routes/bookingRoutes.js
// СВЯЗЬ С ФРОНТЕНДОМ: на Вебинаре 8 метод create вызовет frontend/js/booking.js, а просмотр и remove — frontend/js/my-bookings.js
const mockData = require('../data/mockData');

// GET /api/bookings — список всех бронирований
exports.getAll = function (req, res) {
  // Отправляем клиенту весь массив бронирований в формате JSON
  return res.json(mockData.bookings);
};

// POST /api/bookings — создать бронирование (JSON-данные приходят в req.body благодаря express.json())
// СВЯЗЬ С ФРОНТЕНДОМ: поля roomId, bookingDate, hours, comment отправляются формой в frontend/js/booking.js
exports.create = function (req, res) {
  // 1. Забираем данные, которые пользователь отправил в теле запроса (req.body)
  const roomId = Number(req.body.roomId);
  const bookingDate = req.body.bookingDate;
  const hours = Number(req.body.hours);
  const comment = req.body.comment;

  // 2. Проверяем, что пользователь выбрал комнату, указал дату и корректное число часов
  if (!roomId || roomId <= 0) {
    const errorResponse = { error: 'Выберите корректную комнату' };
    return res.status(400).json(errorResponse);
  }

  if (!bookingDate) {
    const errorResponse = { error: 'Укажите дату бронирования' };
    return res.status(400).json(errorResponse);
  }

  if (!hours || hours < 1 || hours > 24) {
    const errorResponse = { error: 'Количество часов должно быть от 1 до 24' };
    return res.status(400).json(errorResponse);
  }

  // 3. Ищем выбранную комнату в массиве mockData.rooms по её ID
  // Используем ==, чтобы сравнение работало и с числом 1, и со строкой '1'
  let selectedRoom = null;
  mockData.rooms.forEach(function (room) {
    if (room.id == roomId) {
      selectedRoom = room;
    }
  });

  // Если комната с таким ID не нашлась — отправляем статус 404 (Не найдено)
  if (!selectedRoom) {
    const notFoundResponse = { error: 'Выбранная комната не найдена' };
    return res.status(404).json(notFoundResponse);
  }

  // 4. Комментарий необязательный: если его не передали, сохраняем null (пусто)
  let commentValue = null;
  if (comment) {
    commentValue = comment;
  }

  // 5. Собираем объект нового бронирования и считаем итоговую стоимость на сервере
  const totalPrice = selectedRoom.price * hours;
  const newBooking = {
    id: mockData.getNextBookingId(),
    roomId: selectedRoom.id,
    roomName: selectedRoom.name,
    bookingDate: bookingDate,
    hours: hours,
    totalPrice: totalPrice,
    comment: commentValue
  };

  // 6. Добавляем новое бронирование в общий массив в памяти
  mockData.bookings.push(newBooking);

  // 7. Формируем объект успешного ответа и отправляем его со статусом 201 (Создано)
  const successResponse = {
    message: 'Бронирование создано',
    bookingId: newBooking.id,
    roomName: newBooking.roomName,
    totalPrice: newBooking.totalPrice
  };
  return res.status(201).json(successResponse);
};

// DELETE /api/bookings/:id — отменить бронирование по ID из URL (req.params.id)
// СВЯЗЬ С ФРОНТЕНДОМ: будет вызываться кнопкой «Отменить» в frontend/js/my-bookings.js
exports.remove = function (req, res) {
  // 1. Забираем номер бронирования из адреса URL (например, из /api/bookings/2 получим '2')
  const bookingId = Number(req.params.id);

  // 2. Проверяем, что переданный номер положительный
  if (!bookingId || bookingId <= 0) {
    const errorResponse = { error: 'Некорректный номер бронирования' };
    return res.status(400).json(errorResponse);
  }

  // 3. Ищем позицию (индекс) этого бронирования в массиве mockData.bookings
  // Используем ==, потому что из URL приходит строка '2', а в массиве id хранится как число 2
  let foundIndex = -1;
  mockData.bookings.forEach(function (item, index) {
    if (item.id == bookingId) {
      foundIndex = index;
    }
  });

  // 4. Если бронирование с таким номером не нашлось — возвращаем статус 404
  if (foundIndex === -1) {
    const notFoundResponse = { error: 'Бронирование не найдено' };
    return res.status(404).json(notFoundResponse);
  }

  // 5. Удаляем найденное бронирование из массива и отправляем подтверждение клиенту
  mockData.bookings.splice(foundIndex, 1);

  const successResponse = { message: 'Бронирование отменено' };
  return res.json(successResponse);
};
