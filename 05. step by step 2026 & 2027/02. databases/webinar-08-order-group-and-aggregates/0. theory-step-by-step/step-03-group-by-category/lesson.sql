USE sandbox_school;

SELECT
  subject AS предмет,
  COUNT(*) AS сдало_работ,
  ROUND(AVG(points), 1) AS средний_балл
FROM exam_scores
GROUP BY subject
ORDER BY средний_балл DESC;
