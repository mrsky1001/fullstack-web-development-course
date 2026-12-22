-- Шаг 2: Простые вычисления в MySQL без таблиц

SELECT
  450 * 3 AS threeHoursCost,
  CONCAT('Заявка №', 105) AS label,
  NOW() AS currentDatetime;
