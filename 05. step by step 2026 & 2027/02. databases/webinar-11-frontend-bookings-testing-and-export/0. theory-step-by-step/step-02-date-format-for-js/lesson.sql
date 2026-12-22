-- Шаг 2: Сравнение обычной даты и отформатированной строки YYYY-MM-DD

SELECT
  CURDATE() AS rawDate,
  DATE_FORMAT(CURDATE(), '%Y-%m-%d') AS formattedForFrontend,
  DATE_FORMAT(CURDATE(), '%d.%m.%Y') AS russianFormat;
