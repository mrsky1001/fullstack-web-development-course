USE sandbox_school;

-- 1. Все столбцы
SELECT * FROM books;

-- 2. Только название и цена с понятными заголовками
SELECT
  title AS название_книги,
  price AS цена_руб
FROM books;
