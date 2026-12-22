# Базы данных (MySQL) — Пошаговый курс для проекта «СмартОфис» (11 вебинаров)

Пошаговый курс по проектированию и настройке базы данных **MySQL** для портала бронирования офисных комнат **«СмартОфис»**.

Особенности курса:
- База данных создаётся **через ER-диаграмму в MySQL Workbench**, а затем **парсится в SQL-код (`Forward Engineer`)**.
- Занятия идут **параллельно с курсом Бэкенда** ([`../03. backend/`](../03.%20backend/)).
- Весь базовый SQL (включая `JOIN`) проходится за Вебинары 1–9, а **Вебинары 10 и 11 полностью посвящены подключению БД к серверу, настройке клиентской части (`frontend`) под MySQL и сквозному fullstack-тестированию**.

- В **каждом из 11 вебинаров** есть папка **`0. theory-step-by-step/`** с короткими изолированными мини-уроками по азам (в отдельной песочнице `sandbox_school`, чтобы тренироваться без риска испортить основную БД `smartoffice`), а практические SQL-файлы проекта «СмартОфис» (`sql/`, `database/`) находятся в папке **`1. practice-smart-office/`**.
---

## Что используем

- **MySQL Server 8** — сервер базы данных (кодировка `utf8mb4`).
- **MySQL Workbench** — визуальная программа для ER-диаграмм, генерации SQL и проверки таблиц.
- **База `smartoffice`** — 5 нормализованных таблиц: `users`, `rooms`, `equipment`, `room_equipment`, `bookings` (связи `1:N` и `M:N`, `ON DELETE CASCADE`, `UNIQUE`, `CHECK`).

---

## Карта дисциплины (11 вебинаров = 11 шагов)

| Вебинар | Папка | Тема занятия | Результат шага |
|---|---|---|---|
| **Вебинар 1** | [`webinar-01-intro/`](./webinar-01-intro/) | Вводное занятие | Обзор БД «СмартОфис» и план на 11 шагов |
| **Вебинар 2** | [`webinar-02-databases-and-dbms/`](./webinar-02-databases-and-dbms/) | Введение в базы данных и СУБД | Понимание таблиц, строк, столбцов и ключей |
| **Вебинар 3** | [`webinar-03-mysql-and-workbench-setup/`](./webinar-03-mysql-and-workbench-setup/) | Установка и настройка MySQL и MySQL Workbench | Рабочее подключение `Local instance MySQL80` |
| **Вебинар 4** | [`webinar-04-database-design-and-er-diagram/`](./webinar-04-database-design-and-er-diagram/) | Проектирование структуры БД и ER-диаграммы | Готовая ER-диаграмма `smartoffice` в Workbench |
| **Вебинар 5** | [`webinar-05-er-to-sql-and-create/`](./webinar-05-er-to-sql-and-create/) | Основы SQL, `CREATE` и парсинг ER в SQL (`Forward Engineer`) | Сгенерированный `schema.sql` и созданная БД `smartoffice` |
| **Вебинар 6** | [`webinar-06-insert-select-and-filtering/`](./webinar-06-insert-select-and-filtering/) | Наполнение (`INSERT`), выборка и поиск (`SELECT`, `WHERE`, `LIKE`, `LIMIT`) | Заполненные таблицы (`seed.sql`) и простые запросы поиска |
| **Вебинар 7** | [`webinar-07-update-delete-and-cascade/`](./webinar-07-update-delete-and-cascade/) | Изменение и удаление данных (`UPDATE`, `DELETE`) | Обновление записей, отмена заявки и `ON DELETE CASCADE` |
| **Вебинар 8** | [`webinar-08-order-group-and-aggregates/`](./webinar-08-order-group-and-aggregates/) | Сортировка, группировка и подсчёты (`ORDER BY`, `GROUP BY`, `HAVING`, `COUNT`, `SUM`, `AVG`, `MIN`/`MAX`) | Простые сводки по ценам, площади комнат и бронированиям |
| **Вебинар 9** | [`webinar-09-joins-and-multi-table-queries/`](./webinar-09-joins-and-multi-table-queries/) | Объединение таблиц (`INNER JOIN`, `LEFT JOIN`, `GROUP_CONCAT`) | Запросы из нескольких таблиц (`bookings` + `rooms` + `users`, `rooms` + `room_equipment` + `equipment`) |
| **Вебинар 10** | [`webinar-10-db-backend-and-frontend-catalog-auth/`](./webinar-10-db-backend-and-frontend-catalog-auth/) | Подключение БД к серверу и настройка клиента (каталог и вход) | Рабочая связка MySQL ↔ сервер ↔ каталог и вход/регистрация на сайте |
| **Вебинар 11** | [`webinar-11-frontend-bookings-testing-and-export/`](./webinar-11-frontend-bookings-testing-and-export/) | Настройка бронирований на клиенте, сквозное тестирование и экспорт БД | Полный тест всех 7 страниц с MySQL Workbench, дамп и ER-картинка |

---

## Параллельный график с курсом Бэкенда

| Неделя | Базы данных (11 вебинаров) | Бэкенд (9 вебинаров) |
|---|---|---|
| **1–3** | Введение, теория СУБД, установка MySQL и Workbench | Введение, клиент-сервер, Node.js + Express + `nodemon` |
| **4** | Проектирование БД и ER-диаграммы «СмартОфис» | Маршрутизация и Middleware (пока на тестовом массиве в памяти) |
| **5** | Парсинг ER → SQL (`Forward Engineer`) и `schema.sql` | Концепция MVC (`routes/` и `controllers/`) |
| **6** | Наполнение (`seed.sql`), `SELECT`, `WHERE`, `LIKE`, `LIMIT` | Подключение Node.js к MySQL (`config/db.js`, `mysql2`) |
| **7** | `UPDATE`, `DELETE`, `ON DELETE CASCADE` | Регистрация и авторизация (`bcryptjs` + `express-session`) |
| **8** | `ORDER BY`, `GROUP BY`, `COUNT`, `SUM`, `AVG`, `MIN`/`MAX` | Подключение клиентской части (Frontend) к серверу и БД |
| **9** | `INNER JOIN`, `LEFT JOIN` (в т.ч. запрос для «Моих бронирований») | Тестирование веб-приложения *(финал курса бэкенда)* |
| **10** | Подключение БД к серверу + настройка клиента: каталог, регистрация, вход | *Отладка fullstack-проекта* |
| **11** | Настройка клиента: бронирования + сквозное тестирование + дамп и ER-картинка | *Финальная проверка всего проекта «СмартОфис»* |
