-- Вебинар 8. Сортировка (ORDER BY), группировка (GROUP BY) и итоги
USE smartoffice;

-- 1. Сортировка комнат по цене: от дешёвых к дорогим
SELECT id, name, price
FROM rooms
ORDER BY price ASC;

-- 2. Сортировка комнат по площади и вместимости (числовые типы работают корректно!)
SELECT id, name, capacity, area, price
FROM rooms
ORDER BY area DESC;

-- 3. Сортировка комнат по цене: 3 самые дорогие комнаты
SELECT id, name, price
FROM rooms
ORDER BY price DESC
LIMIT 3;

-- 4. Последние бронирования сверху (так работает GET /api/bookings/my)
SELECT id, roomId, bookingDate, hours, totalPrice
FROM bookings
ORDER BY createdAt DESC, id DESC;

-- 5. Агрегатные функции по таблице rooms
SELECT
  COUNT(*) AS totalRooms,
  MIN(price) AS minPrice,
  MAX(price) AS maxPrice,
  ROUND(AVG(price), 2) AS avgPrice
FROM rooms;

-- 6. Сколько всего бронирований и общая выручка
SELECT
  COUNT(*) AS totalBookings,
  SUM(hours) AS totalHours,
  SUM(totalPrice) AS totalRevenue
FROM bookings;

-- 7. GROUP BY: сколько популярных (1) и обычных (0) комнат
SELECT
  isPopular,
  COUNT(*) AS roomsCount,
  ROUND(AVG(price), 2) AS avgPrice
FROM rooms
GROUP BY isPopular;

-- 8. GROUP BY: сколько заявок и на какую сумму у каждого пользователя (3 строки!)
SELECT
  userId,
  COUNT(*) AS bookingsCount,
  SUM(totalPrice) AS totalSpent
FROM bookings
GROUP BY userId;

-- 9. GROUP BY + HAVING: пользователи с 2 и более бронированиями
SELECT
  userId,
  COUNT(*) AS bookingsCount,
  SUM(totalPrice) AS totalSpent
FROM bookings
GROUP BY userId
HAVING COUNT(*) >= 2;
