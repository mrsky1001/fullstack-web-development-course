-- Шаг 3: Связанные таблицы с UNIQUE и FOREIGN KEY в песочнице sandbox_school

USE sandbox_school;

CREATE TABLE IF NOT EXISTS readers (
  id        INT          PRIMARY KEY AUTO_INCREMENT,
  cardCode VARCHAR(20)  NOT NULL UNIQUE,
  fullName  VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS book_loans (
  id        INT  PRIMARY KEY AUTO_INCREMENT,
  readerId INT  NOT NULL,
  bookId   INT  NOT NULL,
  loanDate DATE NOT NULL,

  FOREIGN KEY (readerId) REFERENCES readers(id) ON DELETE CASCADE,
  FOREIGN KEY (bookId)   REFERENCES books(id)   ON DELETE CASCADE
);

SHOW TABLES;
