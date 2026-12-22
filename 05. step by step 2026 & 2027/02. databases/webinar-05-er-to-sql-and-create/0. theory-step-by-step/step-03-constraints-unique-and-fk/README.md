# Шаг 3. Ограничения `UNIQUE` и `FOREIGN KEY` на практике

Связь с кодом: `lesson.sql`.

Добавляем в песочницу `sandbox_school` таблицу читателей `readers` (с уникальным номером читательского билета `cardCode UNIQUE`) и таблицу выдач `book_loans`, связанную внешними ключами с `readers` и `books`.
