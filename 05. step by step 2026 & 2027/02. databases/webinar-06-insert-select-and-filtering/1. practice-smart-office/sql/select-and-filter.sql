-- Вебинар 6. Простые запросы SELECT, WHERE, LIKE, LIMIT
USE smartoffice;

-- 1. Показать все комнаты
SELECT * FROM rooms;

-- 2. Показать только нужные столбцы
SELECT id, name, price, capacity, area FROM rooms;

-- 3. Найти одну комнату по ID (так работает страница описания комнаты)
SELECT * FROM rooms WHERE id = 1;

-- 4. Найти пользователя по логину (так работает вход на сайт)
SELECT id, login, fullName, email FROM users WHERE login = 'admin';

-- 5. Комнаты дешевле 700 рублей в час
SELECT id, name, price FROM rooms WHERE price < 700;

-- 6. Вместительные комнаты на 4 и более человек (теперь capacity — число!)
SELECT id, name, capacity, area FROM rooms WHERE capacity >= 4;

-- 7. Популярные И недорогие комнаты (AND)
SELECT id, name, price FROM rooms WHERE isPopular = 1 AND price <= 500;

-- 8. Очень дешёвые ИЛИ премиальные комнаты (OR)
SELECT id, name, price FROM rooms WHERE price <= 300 OR price >= 1500;

-- 9. Не популярные комнаты (NOT)
SELECT id, name, isPopular FROM rooms WHERE NOT isPopular = 1;

-- 10. Поиск по части названия (LIKE)
SELECT id, name, price FROM rooms WHERE name LIKE '%офис%';

-- 11. Поиск по справочнику оснащения (оборудование с 4K)
SELECT id, name FROM equipment WHERE name LIKE '%4K%';

-- 12. Ограничение результата: только первые 3 популярные комнаты (LIMIT)
SELECT id, name, price FROM rooms WHERE isPopular = 1 LIMIT 3;
