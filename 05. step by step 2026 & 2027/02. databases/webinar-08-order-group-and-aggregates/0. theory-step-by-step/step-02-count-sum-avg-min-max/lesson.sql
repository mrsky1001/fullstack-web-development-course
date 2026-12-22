USE sandbox_school;

SELECT
  COUNT(*) AS всего_работ,
  MIN(points) AS мин_балл,
  MAX(points) AS макс_балл,
  SUM(points) AS сумма_баллов,
  ROUND(AVG(points), 1) AS средний_балл
FROM exam_scores;
