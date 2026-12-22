CREATE DATABASE IF NOT EXISTS sandbox_school CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sandbox_school;

CREATE TABLE IF NOT EXISTS exam_scores (
  id      INT          PRIMARY KEY AUTO_INCREMENT,
  student VARCHAR(100) NOT NULL,
  subject VARCHAR(50)  NOT NULL,
  points  INT          NOT NULL
);

INSERT IGNORE INTO exam_scores (id, student, subject, points) VALUES
  (1, 'Анна', 'Информатика', 95),
  (2, 'Борис', 'Информатика', 82),
  (3, 'Виктор', 'Математика', 74),
  (4, 'Дарья', 'Математика', 91),
  (5, 'Егор', 'Информатика', 88);

-- От самого высокого балла к меньшему (DESC)
SELECT student, subject, points
FROM exam_scores
ORDER BY points DESC;

-- По алфавиту имён (ASC)
SELECT student, subject, points
FROM exam_scores
ORDER BY student ASC;
