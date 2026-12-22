USE sandbox_school;

-- 1. Все 3 кружка и число участников в каждом
SELECT
  c.id,
  c.title AS кружок,
  COUNT(m.id) AS участников
FROM clubs c
LEFT JOIN club_members m ON c.id = m.clubId
GROUP BY c.id, c.title;

-- 2. Найти кружки, куда ещё НИКТО не записался (m.id IS NULL)
SELECT c.id, c.title AS пустой_кружок
FROM clubs c
LEFT JOIN club_members m ON c.id = m.clubId
WHERE m.id IS NULL;
