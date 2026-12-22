USE sandbox_school;

CREATE TABLE IF NOT EXISTS demo_authors (
  id   INT          PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS demo_articles (
  id        INT          PRIMARY KEY AUTO_INCREMENT,
  authorId INT          NOT NULL,
  title     VARCHAR(150) NOT NULL,
  FOREIGN KEY (authorId) REFERENCES demo_authors(id) ON DELETE CASCADE
);

INSERT IGNORE INTO demo_authors (id, name) VALUES (1, 'Тестовый Автор');
INSERT IGNORE INTO demo_articles (id, authorId, title) VALUES
  (1, 1, 'Первая статья автора'),
  (2, 1, 'Вторая статья автора');

-- Видим 2 статьи
SELECT * FROM demo_articles;

-- Удаляем автора → его статьи удаляются каскадно!
DELETE FROM demo_authors WHERE id = 1;

-- Таблица статей теперь пуста (0 строк)
SELECT * FROM demo_articles;
