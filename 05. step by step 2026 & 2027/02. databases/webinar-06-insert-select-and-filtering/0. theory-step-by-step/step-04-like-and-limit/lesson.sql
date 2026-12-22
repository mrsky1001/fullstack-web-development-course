USE sandbox_school;

-- 1. Найти книги, где в названии встречается слово «Поттер» или «JavaScript»
SELECT id, title, price
FROM books
WHERE title LIKE '%Поттер%' OR title LIKE '%JavaScript%';

-- 2. Показать только первые 2 книги из таблицы
SELECT id, title, price
FROM books
LIMIT 2;
