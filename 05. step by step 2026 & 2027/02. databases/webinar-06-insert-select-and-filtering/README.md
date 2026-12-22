# Вебинар 6. Наполнение таблиц (INSERT), выборка и фильтрация (SELECT, WHERE, LIKE, LIMIT)

## План занятия

- `INSERT` — наполнение таблиц `rooms`, `equipment`, `room_equipment`, `users` и `bookings` (`seed.sql`).
- Команда `SELECT` — просмотр данных.
- Фильтрация через `WHERE` и операторы сравнения (`=`, `!=`, `<`, `>`, `<=`, `>=`).
- Логические операторы `AND` / `OR` / `NOT`.
- Поиск по части слова через `LIKE`.
- Ограничение количества строк через `LIMIT`.
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор команд по отдельности (4 мини-урока)](0.%20theory-step-by-step/README.md)** — отдельные короткие уроки на `INSERT`, `SELECT ... AS`, `WHERE / AND / OR` и `LIKE / LIMIT` в песочнице.

---
## 1. Наполняем базу данных (`INSERT`)

База `smartoffice` уже создана на Вебинаре 5, но таблицы пока пустые. Чтобы добавить данные, пишем `INSERT INTO`:

```sql
INSERT INTO rooms (name, description, price, capacity, area, image, isPopular)
VALUES ('Мини-офис Focus', 'Тихое пространство...', 450.00, 2, 12.00, 'img/room-1.jpg', 1);
```

Чтобы скрипт можно было запускать сколько угодно раз без ошибок дубликатов, используют **`INSERT IGNORE INTO`**.

### Выполняем `seed.sql`
Откройте [`1. practice-smart-office/sql/seed.sql`](./1.%20practice-smart-office/sql/seed.sql) в MySQL Workbench и нажмите кнопку молнии (если база ещё не создана, сначала выполните [`1. practice-smart-office/sql/schema.sql`](./1.%20practice-smart-office/sql/schema.sql)):
- в `rooms` появятся **6 офисных комнат** (с числовыми `capacity` и `area`);
- в `equipment` появятся **12 общих позиций оснащения**, а в `room_equipment` — **27 связей** между комнатами и удобствами;
- в `users` появятся **3 тестовых пользователя** (`admin`, `ivanov`, `petrova`, у всех пароль **`12345`** в виде `bcryptjs`-хеша);
- в `bookings` появятся **6 тестовых заявок** (у `admin` — 2, у `ivanov` — 3, у `petrova` — 1; комнаты 5 и 6 пока без заявок для практики `LEFT JOIN`).

> **Важно для параллельного курса Бэкенда:** прямо на этой неделе сервер на Node.js подключается к вашей БД `smartoffice` и сразу читает из неё эти 6 комнат.

---

## 2. Просмотр и фильтрация данных (`SELECT` + `WHERE`)

Базовый просмотр всех строк таблицы:
```sql
SELECT * FROM rooms;
```

Если нужны только подходящие строки, добавляем **`WHERE`**:
```sql
-- Найти комнату с id = 1 (именно так сервер открывает страницу описания комнаты)
SELECT * FROM rooms WHERE id = 1;

-- Найти пользователя по логину (так сервер проверяет вход)
SELECT id, login, fullName FROM users WHERE login = 'admin';

-- Комнаты дешевле 700 рублей в час
SELECT id, name, price FROM rooms WHERE price < 700;

-- Комнаты вместимостью от 4 человек (благодаря типу INT)
SELECT id, name, capacity, area FROM rooms WHERE capacity >= 4;
```

---

## 3. Логические операторы, `LIKE` и `LIMIT`

- **`AND`** — оба условия верны одновременно:
  ```sql
  SELECT name, price FROM rooms WHERE isPopular = 1 AND price <= 500;
  ```
- **`OR`** — верно хотя бы одно условие:
  ```sql
  SELECT name, price FROM rooms WHERE price <= 300 OR price >= 1500;
  ```
- **`NOT`** — наоборот (не подходит под условие):
  ```sql
  SELECT name FROM rooms WHERE NOT isPopular = 1;
  ```
- **`LIKE`** — поиск по части текста (`%` означает «любые символы»):
  ```sql
  -- Комнаты, где в названии есть слово «офис»
  SELECT name, price FROM rooms WHERE name LIKE '%офис%';
  ```
- **`LIMIT`** — показать только первые `N` строк:
  ```sql
  -- Показать только 3 популярные комнаты
  SELECT name, price FROM rooms WHERE isPopular = 1 LIMIT 3;
  ```

Откройте [`1. practice-smart-office/sql/select-and-filter.sql`](./1.%20practice-smart-office/sql/select-and-filter.sql) и выполните запросы по очереди (кнопка «молния с курсором»).

---

## Обратная связь

Проверяем, что у всех в таблице `rooms` ровно 6 комнат, и разбираем, чем `AND` отличается от `OR` и как работает знак `%` в `LIKE`.
