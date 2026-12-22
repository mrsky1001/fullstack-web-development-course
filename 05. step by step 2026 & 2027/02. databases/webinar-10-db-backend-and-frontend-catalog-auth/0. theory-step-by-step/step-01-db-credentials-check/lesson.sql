-- Шаг 1: Проверяем имя пользователя, порт и наличие базы smartoffice

SELECT
  USER() AS currentMysqlUser,
  @@port AS mysqlPort,
  @@character_set_server AS serverCharset;

SHOW DATABASES LIKE 'smartoffice';
