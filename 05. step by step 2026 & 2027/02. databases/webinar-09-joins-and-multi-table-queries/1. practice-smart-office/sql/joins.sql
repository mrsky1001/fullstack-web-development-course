-- Вебинар 9. Объединение таблиц (INNER JOIN и LEFT JOIN)
USE smartoffice;

-- 1. Точный запрос из нашего бэкенда (GET /api/bookings/my)
SELECT
  b.id,
  b.userId,
  b.roomId,
  DATE_FORMAT(b.bookingDate, '%Y-%m-%d') AS bookingDate,
  b.hours,
  b.totalPrice,
  b.comment,
  r.name,
  r.image,
  r.price AS pricePerHour
FROM bookings b
INNER JOIN rooms r ON b.roomId = r.id
WHERE b.userId = 1
ORDER BY b.createdAt DESC, b.id DESC;

-- 2. Объединение 3 таблиц: кто, какую комнату и на какую дату забронировал
SELECT
  b.id AS bookingId,
  u.fullName AS clientName,
  u.phone,
  r.name AS roomName,
  DATE_FORMAT(b.bookingDate, '%Y-%m-%d') AS bookingDate,
  b.hours,
  b.totalPrice
FROM bookings b
INNER JOIN users u ON b.userId = u.id
INNER JOIN rooms r ON b.roomId = r.id
ORDER BY b.bookingDate ASC;

-- 3. Запрос из бэкенда (GET /api/rooms): комнаты + оснащение через M:N (room_equipment + equipment)
SELECT
  r.id,
  r.name,
  r.price,
  r.capacity,
  r.area,
  COALESCE(GROUP_CONCAT(e.name ORDER BY e.name SEPARATOR ', '), '') AS equipment
FROM rooms r
LEFT JOIN room_equipment re ON re.roomId = r.id
LEFT JOIN equipment e ON e.id = re.equipmentId
GROUP BY r.id
ORDER BY r.id ASC;

-- 4. Популярное оснащение: в скольких комнатах есть каждая позиция
SELECT
  e.id,
  e.name,
  COUNT(re.roomId) AS roomsCount
FROM equipment e
LEFT JOIN room_equipment re ON re.equipmentId = e.id
GROUP BY e.id, e.name
ORDER BY roomsCount DESC, e.name ASC;

-- 5. LEFT JOIN: все 6 комнат и сколько раз каждую бронировали
SELECT
  r.id,
  r.name,
  r.price,
  COUNT(b.id) AS bookingsCount
FROM rooms r
LEFT JOIN bookings b ON r.id = b.roomId
GROUP BY r.id, r.name, r.price
ORDER BY r.id ASC;

-- 6. LEFT JOIN: какие комнаты ещё НИ РАЗУ не бронировали (вернёт комнаты 5 и 6)
SELECT
  r.id,
  r.name
FROM rooms r
LEFT JOIN bookings b ON r.id = b.roomId
WHERE b.id IS NULL;
