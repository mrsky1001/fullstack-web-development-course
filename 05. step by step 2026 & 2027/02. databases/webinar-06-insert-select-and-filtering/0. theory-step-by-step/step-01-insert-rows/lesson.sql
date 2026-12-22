-- Шаг 1: Вставка 5 книг в песочницу sandbox_school

CREATE DATABASE IF NOT EXISTS sandbox_school CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sandbox_school;

CREATE TABLE IF NOT EXISTS books (
  id    INT           PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(150)  NOT NULL,
  genre VARCHAR(50)   NOT NULL,
  pages INT           NOT NULL,
  price DECIMAL(10,2) NOT NULL
);

INSERT IGNORE INTO books (id, title, genre, pages, price) VALUES
  (1, 'Гарри Поттер и философский камень', 'Фэнтези', 432, 690.00),
  (2, 'Хоббит, или Туда и обратно', 'Фэнтези', 310, 520.00),
  (3, 'Ревизор', 'Классика', 128, 240.00),
  (4, 'Капитанская дочка', 'Классика', 192, 290.00),
  (5, 'JavaScript на практике', 'Программирование', 260, 750.00);

SELECT * FROM books;
