-- Вебинар 10. Проверка таблиц MySQL после действий на сайте
-- Запускайте в Workbench после регистрации и проверки каталога
USE smartoffice;

-- 1. Проверяем, что в каталоге 6 комнат
SELECT id, name, price, isPopular FROM rooms ORDER BY id;

-- 2. Проверяем пользователей (должен появиться ваш новый зарегистрированный аккаунт!)
-- Обратите внимание на столбец password: там bcryptjs-хеш, а не открытый пароль
SELECT id, login, LEFT(password, 20) AS passwordHashPreview, fullName, email, phone, createdAt
FROM users
ORDER BY id DESC;

-- 3. Быстрый эксперимент: меняем цену комнаты #1, смотрим на сайте (F5) и возвращаем обратно
-- UPDATE rooms SET price = 490.00 WHERE id = 1;
-- UPDATE rooms SET price = 450.00 WHERE id = 1;
