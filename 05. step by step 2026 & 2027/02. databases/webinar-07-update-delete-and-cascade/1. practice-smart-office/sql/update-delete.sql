-- Вебинар 7. Изменение и удаление данных (UPDATE, DELETE)
-- Выполняйте запросы по очереди (кнопка «молния с курсором»)
USE smartoffice;

-- 1. Добавим временную заявку для проверки UPDATE и DELETE
INSERT INTO bookings (id, userId, roomId, bookingDate, hours, totalPrice, comment)
VALUES (10, 1, 3, '2026-12-30', 2, 500.00, 'Пробная заявка');

SELECT * FROM bookings;

-- 2. UPDATE: изменим часы, сумму и комментарий у заявки #10
UPDATE bookings
SET hours = 3, totalPrice = 750.00, comment = 'Продлили до 3 часов'
WHERE id = 10;

SELECT * FROM bookings;

-- 3. DELETE: отменим заявку #10 с проверкой владельца (userId = 1)
DELETE FROM bookings
WHERE id = 10 AND userId = 1;

SELECT * FROM bookings;

-- 4. Проверяем ON DELETE CASCADE:
-- Создаём временного пользователя с id = 99 и заявку для него
INSERT INTO users (id, login, password, fullName, email, phone)
VALUES (99, 'testTemp', '$2a$10$krnlVZ4h2/9aFYpxMX38Ju/WxsTQpGprtOvhdlOmC5BvD/CrAzD8G', 'Тестовый Пользователь', 'test@mail.ru', '+7 (999) 000-00-00');

INSERT INTO bookings (id, userId, roomId, bookingDate, hours, totalPrice, comment)
VALUES (99, 99, 4, '2026-12-31', 1, 600.00, 'Заявка тестового пользователя');

SELECT * FROM bookings;

-- Удаляем пользователя #99 — его заявка #99 исчезнет автоматически!
DELETE FROM users WHERE id = 99;

-- Убеждаемся, что в таблице остались только 6 исходных заявок
SELECT * FROM bookings;
