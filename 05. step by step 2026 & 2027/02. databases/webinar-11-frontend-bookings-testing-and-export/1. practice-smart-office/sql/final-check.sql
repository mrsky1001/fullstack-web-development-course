-- Вебинар 11. Простой проверочный скрипт для fullstack-тестирования
-- Запускайте в MySQL Workbench во время проверки работы сайта
USE smartoffice;

-- 1. Проверка, что все 5 таблиц на месте
SHOW TABLES;

-- 2. Все комнаты каталога с оснащением (через room_equipment и equipment)
SELECT
  r.id,
  r.name,
  r.price,
  r.capacity,
  r.area,
  r.isPopular,
  COALESCE(GROUP_CONCAT(e.name ORDER BY e.name SEPARATOR ', '), '') AS equipment
FROM rooms r
LEFT JOIN room_equipment re ON re.roomId = r.id
LEFT JOIN equipment e ON e.id = re.equipmentId
GROUP BY r.id
ORDER BY r.id;

-- 3. Все зарегистрированные пользователи (без вывода полного хеша)
SELECT id, login, fullName, email, phone, createdAt
FROM users
ORDER BY id DESC;

-- 4. Все бронирования с именем пользователя и названием комнаты
SELECT
  b.id AS bookingId,
  u.login,
  u.fullName,
  r.name AS roomName,
  DATE_FORMAT(b.bookingDate, '%Y-%m-%d') AS bookingDate,
  b.hours,
  b.totalPrice,
  b.comment
FROM bookings b
INNER JOIN users u ON b.userId = u.id
INNER JOIN rooms r ON b.roomId = r.id
ORDER BY b.id DESC;
