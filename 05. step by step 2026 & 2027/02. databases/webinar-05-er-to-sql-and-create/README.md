# Вебинар 5. Основы SQL, команда CREATE и парсинг ER-диаграммы в SQL

## План занятия

- Понятие SQL и структура SQL-запросов.
- Типы данных MySQL.
- Создание таблиц: `CREATE DATABASE`, `CREATE TABLE`.
- Ограничения: `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`.
- Парсинг (генерация) SQL-структуры из ER-диаграммы через `Forward Engineer`.
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор азов типов данных и CREATE TABLE (3 мини-урока)](0.%20theory-step-by-step/README.md)** — выбор типов данных и создание первых связанных таблиц в тренировочной песочнице `sandbox_school`.

---
## 1. Что такое SQL и группы команд

**SQL (Structured Query Language)** — стандартный язык для работы с реляционными базами данных. Все команды делятся на основные группы:

- **DDL (Data Definition Language)** — работа со структурой БД: `CREATE`, `ALTER`, `DROP` *(тема этого вебинара)*.
- **DML (Data Manipulation Language)** — работа с данными внутри таблиц: `INSERT`, `SELECT`, `UPDATE`, `DELETE` *(Вебинары 6–10)*.

Правила оформления SQL:
- Ключевые слова принято писать ЗАГЛАВНЫМИ (`CREATE TABLE`, `SELECT`, `WHERE`).
- Каждая команда заканчивается точкой с запятой `;`.
- Комментарии начинаются с `-- ` (двойной дефис и пробел).

---

## 2. Основные типы данных MySQL в проекте «СмартОфис»

| Тип данных | Что хранит | Где используется у нас |
|---|---|---|
| `INT` | Целое число | `id`, `userId`, `roomId`, `equipmentId`, `capacity`, `hours` |
| `VARCHAR(N)` | Короткая строка до `N` символов | `login` (50), `equipment.name` (100), `fullName` (150), `name` (200), `image` (255) |
| `TEXT` | Длинный текст | `description`, `comment` |
| `DECIMAL(10,2)` | Точное дробное число (для денег!) | `price`, `totalPrice` (`area` храним в `DECIMAL(6,2)`) |
| `DATE` | Дата в формате `YYYY-MM-DD` | `bookingDate` |
| `DATETIME` | Дата и время | `createdAt` |
| `TINYINT(1)` | Логический флаг (`0` или `1`) | `isPopular` |

> **Почему для денег `DECIMAL(10,2)`, а не `FLOAT`?** Тип `FLOAT` даёт погрешности округления, а `DECIMAL(10,2)` хранит дробную часть без погрешности.

---

## 3. Ограничения (Constraints)

- **`PRIMARY KEY`** — первичный ключ: уникальный идентификатор строки (`id`, либо составной `PRIMARY KEY (roomId, equipmentId)` в таблице-связке).
- **`AUTO_INCREMENT`** — MySQL сам присваивает следующий номер (`1`, `2`, `3`...).
- **`NOT NULL`** — поле обязательно к заполнению.
- **`UNIQUE`** — значения в столбце не могут повторяться (например, `users.login`, `users.email`, `equipment.name`).
- **`CHECK`** — проверка бизнес-правила на уровне БД (`price > 0`, `capacity > 0`, `area > 0`, `hours BETWEEN 1 AND 24`, `totalPrice > 0`).
- **`DEFAULT`** — значение по умолчанию (`CURRENT_TIMESTAMP`, `0`, `'img/no-image.svg'`).
- **`FOREIGN KEY ... REFERENCES ... ON DELETE CASCADE`** — связывает таблицу с родительской и не позволяет записать несуществующий `userId`, `roomId` или `equipmentId`.

---

## 4. Парсинг ER-диаграммы в SQL (`Forward Engineer`)

Откройте сохранённую на прошлом вебинаре модель `smartoffice.mwb` в MySQL Workbench:

1. В верхнем меню выберите **`Database -> Forward Engineer...`** (или нажмите `Ctrl + G`).
2. **Stored Connection:** выберите `Local instance MySQL80` → **Next**.
3. **Options:** можно отметить `Generate INSERT Statements for Tables` (если хотите) и `DROP Objects Before Each CREATE Object` (по желанию для пересоздания с нуля) → **Next**.
4. **Select Objects to Forward Engineer:** убедитесь, что выбраны все 5 таблиц (`users`, `rooms`, `equipment`, `room_equipment`, `bookings`) → **Next**.
5. **Review SQL Script:** здесь Workbench **сгенерировал SQL-код из ER-диаграммы**!
   - Нажмите **`Save to File...`** и сохраните скрипт как `schema.sql` — он пригодится для переноса базы и сдачи проекта.
   - Нажмите **`Next`**, чтобы сразу выполнить этот SQL на сервере MySQL.
6. Дождитесь зелёного сообщения **Forward Engineering Finished Successfully** → **Close**.

---

## 5. Разбор чистого `schema.sql` и проверка результата

Сгенерированный скрипт можно очистить от служебных настроек Workbench — готовый, аккуратный и прокомментированный вариант лежит в [`1. practice-smart-office/sql/schema.sql`](./1.%20practice-smart-office/sql/schema.sql). Его также можно выполнить напрямую в SQL Editor (кнопка молнии).

После создания базы откройте [`1. practice-smart-office/sql/verify-schema.sql`](./1.%20practice-smart-office/sql/verify-schema.sql) и выполните:
- `SHOW TABLES;` — должны отобразиться ровно 5 таблиц: `bookings`, `equipment`, `room_equipment`, `rooms`, `users`.
- `DESCRIBE rooms;` — проверяем числовые типы `capacity` (`INT`), `area` (`DECIMAL(6,2)`) и отсутствие строкового `equipment`.
- `SHOW CREATE TABLE room_equipment;` и `SHOW CREATE TABLE bookings;` — убеждаемся, что составной ключ, `CHECK` и внешние ключи созданы с `ON DELETE CASCADE`.

> **Связь с параллельным курсом Бэкенда:** теперь база данных `smartoffice` физически существует на вашем сервере MySQL. На следующем вебинаре (Вебинар 6) мы наполним её данными, и сервер на Node.js сможет сразу подключиться к ней.

---

## Обратная связь

Проверяем, у всех ли в разделе `Schemas` (кнопка обновления Refresh) появилась база `smartoffice` и все 5 таблиц.
