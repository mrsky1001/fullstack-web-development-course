-- Вебинар 3. Проверка подключения к MySQL Server
-- Выполните скрипт в MySQL Workbench (кнопка молнии)
-- 1. Посмотреть установленную версию MySQL
SELECT VERSION() AS mysqlVersion;

-- 2. Посмотреть текущего пользователя и текущее время сервера
SELECT CURRENT_USER() AS currentDbUser, NOW() AS serverTime;

-- 3. Показать список доступных баз данных (схем)
SHOW DATABASES;
