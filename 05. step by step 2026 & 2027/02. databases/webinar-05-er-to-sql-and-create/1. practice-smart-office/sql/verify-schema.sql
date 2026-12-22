-- Вебинар 5. Проверка созданной структуры БД smartoffice
USE smartoffice;

-- 1. Список таблиц в базе smartoffice (должно быть 5 таблиц)
SHOW TABLES;

-- 2. Подробное описание столбцов каждой таблицы
DESCRIBE users;
DESCRIBE rooms;
DESCRIBE equipment;
DESCRIBE room_equipment;
DESCRIBE bookings;

-- 3. Проверка внешних ключей и ограничений (PRIMARY KEY, FOREIGN KEY, CHECK, ON DELETE CASCADE)
SHOW CREATE TABLE room_equipment;
SHOW CREATE TABLE bookings;
