USE sandbox_school;

SELECT
  m.id,
  m.studentName AS участник,
  c.title AS кружок
FROM club_members m
INNER JOIN clubs c ON m.clubId = c.id;
