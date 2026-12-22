USE sandbox_school;

-- 1. Книги дешевле 400 рублей
SELECT id, title, price FROM books WHERE price < 400;

-- 2. Жанр «Фэнтези» И объём больше 350 страниц (AND)
SELECT id, title, genre, pages
FROM books
WHERE genre = 'Фэнтези' AND pages > 350;

-- 3. Жанр «Программирование» ИЛИ очень дешёвые книги до 250 руб. (OR)
SELECT id, title, genre, price
FROM books
WHERE genre = 'Программирование' OR price <= 250;
