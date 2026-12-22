CREATE DATABASE IF NOT EXISTS sandbox_school CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sandbox_school;

CREATE TABLE IF NOT EXISTS fk_parent (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS fk_child (
  id INT PRIMARY KEY AUTO_INCREMENT,
  parentId INT NOT NULL,
  FOREIGN KEY (parentId) REFERENCES fk_parent(id) ON DELETE CASCADE
);

INSERT IGNORE INTO fk_parent (id, title) VALUES (1, 'Существующий объект #1');

-- Эта вставка пройдёт успешно (parentId = 1 существует):
INSERT INTO fk_child (parentId) VALUES (1);
SELECT * FROM fk_child;

-- А если раскомментировать строку ниже — MySQL заблокирует неверную запись (parentId = 999 нет!):
-- INSERT INTO fk_child (parentId) VALUES (999);
