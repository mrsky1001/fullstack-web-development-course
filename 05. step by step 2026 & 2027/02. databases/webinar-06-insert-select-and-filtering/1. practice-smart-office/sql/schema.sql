-- СмартОфис — Итоговая схема базы данных из 5 таблиц (schema.sql)
CREATE DATABASE IF NOT EXISTS smartoffice
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smartoffice;

CREATE TABLE IF NOT EXISTS users (
  id        INT            PRIMARY KEY AUTO_INCREMENT,
  login     VARCHAR(50)    NOT NULL UNIQUE,
  password  VARCHAR(255)   NOT NULL,
  fullName  VARCHAR(150)   NOT NULL,
  email     VARCHAR(100)   NOT NULL UNIQUE,
  phone     VARCHAR(20)    NOT NULL,
  createdAt DATETIME       DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS rooms (
  id          INT            PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(200)   NOT NULL,
  description TEXT           NOT NULL,
  price       DECIMAL(10,2)  NOT NULL,
  capacity    INT            NOT NULL,
  area        DECIMAL(6,2)   NOT NULL,
  image       VARCHAR(255)   DEFAULT 'img/no-image.svg',
  isPopular   TINYINT(1)     DEFAULT 0,
  createdAt   DATETIME       DEFAULT CURRENT_TIMESTAMP,

  CHECK (price > 0),
  CHECK (capacity > 0),
  CHECK (area > 0)
);

CREATE TABLE IF NOT EXISTS equipment (
  id   INT          PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS room_equipment (
  roomId      INT NOT NULL,
  equipmentId INT NOT NULL,

  PRIMARY KEY (roomId, equipmentId),
  FOREIGN KEY (roomId)      REFERENCES rooms(id)     ON DELETE CASCADE,
  FOREIGN KEY (equipmentId) REFERENCES equipment(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookings (
  id          INT            PRIMARY KEY AUTO_INCREMENT,
  userId      INT            NOT NULL,
  roomId      INT            NOT NULL,
  bookingDate DATE           NOT NULL,
  hours       INT            NOT NULL,
  totalPrice  DECIMAL(10,2)  NOT NULL,
  comment     TEXT           DEFAULT NULL,
  createdAt   DATETIME       DEFAULT CURRENT_TIMESTAMP,

  CHECK (hours BETWEEN 1 AND 24),
  CHECK (totalPrice > 0),
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (roomId) REFERENCES rooms(id) ON DELETE CASCADE
);
