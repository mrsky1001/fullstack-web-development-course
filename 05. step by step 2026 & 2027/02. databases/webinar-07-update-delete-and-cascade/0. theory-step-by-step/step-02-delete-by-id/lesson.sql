USE sandbox_school;

INSERT IGNORE INTO notes_sandbox (id, text, done) VALUES
  (3, 'Временная черновая заметка для удаления', 0);

SELECT * FROM notes_sandbox;

-- Удаляем только черновую заметку #3
DELETE FROM notes_sandbox WHERE id = 3;

SELECT * FROM notes_sandbox;
