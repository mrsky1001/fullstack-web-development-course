-- СмартОфис — Создание базы данных и таблиц (schema.sql)
-- Итоговый SQL-скрипт структуры из 5 таблиц, полученной из ER-диаграммы
-- Везде для столбцов используется стиль именования camelCase (как в JS/JSON API)
-- Кодировка utf8mb4 обеспечивает корректное хранение кириллицы
CREATE DATABASE IF NOT EXISTS smartoffice
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smartoffice;

-- 1. Таблица users — зарегистрированные пользователи
CREATE TABLE IF NOT EXISTS users (
  id        INT            PRIMARY KEY AUTO_INCREMENT,  -- Первичный ключ
  login     VARCHAR(50)    NOT NULL UNIQUE,             -- Уникальный логин
  password  VARCHAR(255)   NOT NULL,                    -- Хеш пароля (bcryptjs)
  fullName  VARCHAR(150)   NOT NULL,                    -- ФИО пользователя
  email     VARCHAR(100)   NOT NULL UNIQUE,             -- Уникальная электронная почта
  phone     VARCHAR(20)    NOT NULL,                    -- Номер телефона
  createdAt DATETIME       DEFAULT CURRENT_TIMESTAMP    -- Дата регистрации
);

-- 2. Таблица rooms — офисные комнаты и рабочие пространства
-- Оснащение вынесено в отдельные таблицы equipment и room_equipment (1НФ, связь M:N)
CREATE TABLE IF NOT EXISTS rooms (
  id          INT            PRIMARY KEY AUTO_INCREMENT, -- Первичный ключ
  name        VARCHAR(200)   NOT NULL,                   -- Название комнаты
  description TEXT           NOT NULL,                   -- Подробное описание
  price       DECIMAL(10,2)  NOT NULL,                   -- Цена за 1 час (руб.)
  capacity    INT            NOT NULL,                   -- Вместимость (чел.)
  area        DECIMAL(6,2)   NOT NULL,                   -- Площадь (м²)
  image       VARCHAR(255)   DEFAULT 'img/no-image.svg', -- Путь к изображению
  isPopular   TINYINT(1)     DEFAULT 0,                  -- 1 = популярная на главной
  createdAt   DATETIME       DEFAULT CURRENT_TIMESTAMP,  -- Дата добавления

  CHECK (price > 0),
  CHECK (capacity > 0),
  CHECK (area > 0)
);

-- 3. Таблица equipment — справочник оснащения и удобств
CREATE TABLE IF NOT EXISTS equipment (
  id   INT          PRIMARY KEY AUTO_INCREMENT,          -- Первичный ключ
  name VARCHAR(100) NOT NULL UNIQUE                      -- Уникальное название удобства
);

-- 4. Таблица room_equipment — связь M:N между rooms и equipment
-- Составной первичный ключ запрещает дублировать одно удобство в одной комнате
CREATE TABLE IF NOT EXISTS room_equipment (
  roomId      INT NOT NULL,                              -- Внешний ключ на rooms
  equipmentId INT NOT NULL,                              -- Внешний ключ на equipment

  PRIMARY KEY (roomId, equipmentId),
  FOREIGN KEY (roomId)      REFERENCES rooms(id)     ON DELETE CASCADE,
  FOREIGN KEY (equipmentId) REFERENCES equipment(id) ON DELETE CASCADE
);

-- 5. Таблица bookings — бронирования пользователей
-- Связывает users и rooms через два внешних ключа (1:N)
CREATE TABLE IF NOT EXISTS bookings (
  id          INT            PRIMARY KEY AUTO_INCREMENT, -- Номер заявки (ID)
  userId      INT            NOT NULL,                   -- Внешний ключ на users
  roomId      INT            NOT NULL,                   -- Внешний ключ на rooms
  bookingDate DATE           NOT NULL,                   -- Дата бронирования
  hours       INT            NOT NULL,                   -- Количество часов (1..24)
  totalPrice  DECIMAL(10,2)  NOT NULL,                   -- Итоговая стоимость
  comment     TEXT           DEFAULT NULL,               -- Комментарий (необязательно)
  createdAt   DATETIME       DEFAULT CURRENT_TIMESTAMP,  -- Дата создания заявки

  CHECK (hours BETWEEN 1 AND 24),
  CHECK (totalPrice > 0),
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (roomId) REFERENCES rooms(id) ON DELETE CASCADE
);
