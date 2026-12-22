-- Шаг 2: Создание тренировочной базы sandbox_school и таблицы books

CREATE DATABASE IF NOT EXISTS sandbox_school
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE sandbox_school;

CREATE TABLE IF NOT EXISTS books (
  id           INT           PRIMARY KEY AUTO_INCREMENT,
  title        VARCHAR(150)  NOT NULL,
  genre        VARCHAR(50)   NOT NULL,
  pages        INT           NOT NULL,
  price        DECIMAL(10,2) NOT NULL,
  isAvailable TINYINT(1)    DEFAULT 1
);

-- Проверяем структуру созданной таблицы
DESCRIBE books;
