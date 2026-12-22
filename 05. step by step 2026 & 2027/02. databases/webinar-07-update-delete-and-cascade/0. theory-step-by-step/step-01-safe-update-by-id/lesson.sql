CREATE DATABASE IF NOT EXISTS sandbox_school CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sandbox_school;

CREATE TABLE IF NOT EXISTS notes_sandbox (
  id   INT          PRIMARY KEY AUTO_INCREMENT,
  text VARCHAR(150) NOT NULL,
  done TINYINT(1)   DEFAULT 0
);

INSERT IGNORE INTO notes_sandbox (id, text, done) VALUES
  (1, 'Выучить команду SELECT', 1),
  (2, 'Потренировать команду UPDATE', 0);

-- Обновляем ТОЛЬКО строку с id = 2
UPDATE notes_sandbox
SET done = 1, text = 'Команда UPDATE успешно отработана!'
WHERE id = 2;

SELECT * FROM notes_sandbox;
