CREATE DATABASE IF NOT EXISTS sandbox_school CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sandbox_school;

CREATE TABLE IF NOT EXISTS clubs (
  id    INT          PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS club_members (
  id           INT          PRIMARY KEY AUTO_INCREMENT,
  studentName VARCHAR(100) NOT NULL,
  clubId      INT          NOT NULL,
  FOREIGN KEY (clubId) REFERENCES clubs(id) ON DELETE CASCADE
);

INSERT IGNORE INTO clubs (id, title) VALUES
  (1, 'Робототехника'),
  (2, 'Шахматы'),
  (3, 'Астрономия');

INSERT IGNORE INTO club_members (id, studentName, clubId) VALUES
  (1, 'Алина', 1),
  (2, 'Максим', 1),
  (3, 'Тимур', 2);

SELECT * FROM clubs;
SELECT * FROM club_members;
