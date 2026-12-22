# Бэкенд (Node.js + Express) — Пошаговый курс для проекта «СмартОфис» (9 вебинаров)

Пошаговый курс по разработке серверной части (**Backend**) для портала бронирования офисных комнат **«СмартОфис»**.

Курс идёт **параллельно с дисциплиной «Базы данных»** ([`../02. databases/`](../02.%20databases/)). Итоговое задание на весь fullstack-проект оформлено в файле [`../Итоговая-работа-ТЗ-СмартОфис-Fullstack.md`](../Итоговая-работа-ТЗ-СмартОфис-Fullstack.md).

- **В каждом из 9 вебинаров** есть папка **`0. theory-step-by-step/`** с короткими мини-уроками по базовым конструкциям JS и Node.js (`require`, `Express`, `Router`, `async/await`, `try/catch`, `bcryptjs`, сессии, `fetch`) на простых бытовых примерах, а практический проект «СмартОфис» (`backend/`, `frontend/`, `database/`) находится в папке **`1. practice-smart-office/`**.
---

## Стек технологий

- **Сервер:** Node.js + Express 4 (`npm run dev` с `nodemon`, `npm start` с `node`)
- **База данных:** `mysql2` (пул подключений, параметризованные запросы `?`)
- **Регистрация и авторизация:** `bcryptjs` (хеширование паролей) + `express-session` (серверные cookie-сессии) + простой `authMiddleware.js` для регистрации, входа, выхода и защиты маршрутов.
- **Один адрес (`http://localhost:3000`):** Express сам раздаёт `frontend/` через `express.static`, поэтому cookie сессий работают стабильно.

---

## Карта дисциплины (9 вебинаров = 9 шагов)

| Вебинар | Папка | Тема занятия | Результат шага |
|---|---|---|---|
| **Вебинар 1** | [`webinar-01-intro/`](./webinar-01-intro/) | Вводное занятие | Обзор роли сервера и дорожная карта курса |
| **Вебинар 2** | [`webinar-02-client-server-architecture/`](./webinar-02-client-server-architecture/) | Клиент-серверная архитектура | HTTP, JSON, REST и проектирование API «СмартОфис» |
| **Вебинар 3** | [`webinar-03-nodejs-express-basics/`](./webinar-03-nodejs-express-basics/) | Основы Node.js и фреймворка Express | Первый сервер `server.js`, статика `frontend/`, `/api/health`, `nodemon` |
| **Вебинар 4** | [`webinar-04-express-routing-and-middleware/`](./webinar-04-express-routing-and-middleware/) | Маршрутизация в Express и Middleware | `express.Router`, `GET/POST/DELETE` на mock-данных, `loggerMiddleware` |
| **Вебинар 5** | [`webinar-05-mvc-architecture/`](./webinar-05-mvc-architecture/) | Концепция MVC в веб-разработке | Разделение логики на `routes/` и `controllers/` |
| **Вебинар 6** | [`webinar-06-nodejs-and-mysql-integration/`](./webinar-06-nodejs-and-mysql-integration/) | Соединение MySQL и Node.js | `config/db.js` (`mysql2`), перевод комнат и бронирований на MySQL |
| **Вебинар 7** | [`webinar-07-auth-sessions-and-bcrypt/`](./webinar-07-auth-sessions-and-bcrypt/) | Регистрация и авторизация (`bcryptjs` + сессии) | `/api/auth/*`, `express-session`, `authMiddleware`, привязка заявок к `userId` |
| **Вебинар 8** | [`webinar-08-frontend-backend-integration/`](./webinar-08-frontend-backend-integration/) | Настройка клиентской части и соединение с сервером | Весь фронтенд на `fetch('/api/...')`, без `data.js` и `localStorage` |
| **Вебинар 9** | [`webinar-09-testing-and-final-assembly/`](./webinar-09-testing-and-final-assembly/) | Тестирование веб-приложения и итоговая сборка | Сквозной чек-лист приёмки всех 7 страниц, API, БД и сдача ZIP |

---

## Итоговые маршруты API «СмартОфис»

| Метод | URL | Доступ | Назначение |
|---|---|---|---|
| `GET` | `/api/health` | открытый | Проверка работы сервера и подключения к MySQL |
| `GET` | `/api/rooms` | открытый | Список всех 6 офисных комнат из таблицы `rooms` |
| `GET` | `/api/rooms/:id` | открытый | Одна комната по `id` для страницы описания |
| `POST` | `/api/auth/register` | открытый | Регистрация нового пользователя (хеш `bcryptjs`) |
| `POST` | `/api/auth/login` | открытый | Вход по логину и паролю, создание серверной сессии |
| `POST` | `/api/auth/logout` | открытый | Завершение сессии и очистка cookie `connect.sid` |
| `GET` | `/api/auth/check` | открытый | Проверка активной сессии для шапки и защиты страниц |
| `POST` | `/api/bookings` | только после входа (`401`) | Создание бронирования (цена считается на сервере) |
| `GET` | `/api/bookings/my` | только после входа (`401`) | Бронирования текущего пользователя (`JOIN rooms`) |
| `DELETE` | `/api/bookings/:id` | только после входа (`401`) | Отмена собственного бронирования (`AND userId = ?`) |

---

## Параллельный график с курсом БД

| Неделя | Бэкенд (9 вебинаров) | Базы данных (11 вебинаров) |
|---|---|---|
| **1–3** | Введение → Архитектура → Express + `nodemon` | Введение → Теория СУБД → Установка MySQL и Workbench |
| **4** | Маршрутизация и Middleware (mock-данные в памяти) | Проектирование БД и ER-диаграммы «СмартОфис» |
| **5** | Концепция MVC (`routes/` и `controllers/`) | Парсинг ER → SQL (`Forward Engineer`) и `schema.sql` |
| **6** | Подключение `mysql2` к `smartoffice` (`config/db.js`) | Наполнение (`seed.sql`), `SELECT`, `WHERE`, `LIKE`, `LIMIT` |
| **7** | Регистрация и авторизация (`bcryptjs` + `express-session`) | `UPDATE`, `DELETE`, `ON DELETE CASCADE` |
| **8** | Настройка клиентской части (`frontend/js/`) под API и БД | `ORDER BY`, `GROUP BY`, `COUNT`, `SUM`, `AVG`, `MIN`/`MAX` |
| **9** | Тестирование веб-приложения *(финал курса бэкенда)* | `INNER JOIN`, `LEFT JOIN` (запрос для «Моих бронирований») |
| **10–11** | *Курс БД продолжает fullstack-практику!* | Подключение БД к серверу, настройка клиента, полный тест и дамп |
