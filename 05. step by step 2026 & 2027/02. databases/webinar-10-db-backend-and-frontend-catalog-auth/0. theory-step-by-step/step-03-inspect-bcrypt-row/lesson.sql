-- Шаг 3: Проверяем длину и префикс хешей паролей в таблице users

USE smartoffice;

SELECT
  id,
  login,
  CHAR_LENGTH(password) AS длина_хеша,
  LEFT(password, 7) AS алгоритм_и_раунды
FROM users;
