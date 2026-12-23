# Вебинар 4. Маршрутизация в Express и Middleware

## План занятия

- Основы маршрутизации в Express (`app.get`, `app.post`, `app.delete`).
- Группировка маршрутов с помощью `express.Router()`.
- Реализация HTTP-методов для комнат и бронирований (пока на mock-данных в памяти).
- Промежуточные обработчики (`Middleware`): `express.json()` и собственный логгер запросов.
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор азов Router и Middleware (4 мини-урока)](0.%20theory-step-by-step/README.md)** — параметры `:id`, приём `POST`-данных через `express.json()`, функция `next()` и `express.Router()` на примере заметок.

---
## 1. Зачем нужны `Router` и `Middleware`

Если писать все маршруты приложения в одном файле `server.js`, он быстро превратится в сотни строк нечитаемого кода.

- **`express.Router()`** позволяет разложить маршруты по отдельным файлам по смыслу:
  - [`1. practice-smart-office/backend/routes/roomRoutes.js`](./1.%20practice-smart-office/backend/routes/roomRoutes.js) — всё про офисные комнаты (`/api/rooms`);
  - [`1. practice-smart-office/backend/routes/bookingRoutes.js`](./1.%20practice-smart-office/backend/routes/bookingRoutes.js) — всё про бронирования (`/api/bookings`).
- **`Middleware`** — промежуточная функция `(req, res, next)`, которая срабатывает **до** обработчика маршрута:
  - `express.json()` — разбирает JSON из тела `POST`-запроса и кладёт его в `req.body`;
  - [`1. practice-smart-office/backend/middleware/loggerMiddleware.js`](./1.%20practice-smart-office/backend/middleware/loggerMiddleware.js) — выводит в консоль время, метод и URL каждого запроса и передаёт управление дальше через `next()`.

> **Почему здесь `data/mockData.js`?** Параллельно на 4-й неделе курса «Базы данных» мы только рисуем ER-диаграмму в MySQL Workbench. Поэтому сегодня сервер хранит 6 комнат и 2 заявки в оперативной памяти ([`1. practice-smart-office/backend/data/mockData.js`](./1.%20practice-smart-office/backend/data/mockData.js)), а на Вебинаре 6 мы заменим этот файл на MySQL.

---

## 2. Реализованные маршруты на этом шаге

| Метод | URL | Что делает |
|---|---|---|
| `GET` | `/api/health` | Проверка работы сервера |
| `GET` | `/api/rooms` | Вернуть массив всех 6 комнат |
| `GET` | `/api/rooms/:id` | Вернуть одну комнату по числовому `id` (или `400` / `404`) |
| `GET` | `/api/bookings` | Вернуть список всех mock-бронирований |
| `POST` | `/api/bookings` | Создать новое бронирование (с пересчётом цены на сервере) |
| `DELETE` | `/api/bookings/:id` | Удалить бронирование по `id` |

---

## 3. Как запустить и проверить

```bash
cd "1. practice-smart-office/backend"
npm install
npm run dev
```

Проверьте работу маршрутов:
1. В браузере откройте:
   - `http://localhost:3000/api/rooms` — список 6 комнат;
   - `http://localhost:3000/api/rooms/1` — комната «Мини-офис Focus»;
   - `http://localhost:3000/api/rooms/999` — ошибка `404` («Комната не найдена»);
   - `http://localhost:3000/api/bookings` — список 2 тестовых заявок.
2. Посмотрите в консоль терминала — `loggerMiddleware` печатает каждый входящий запрос.
3. Проверьте `POST /api/bookings` и `DELETE /api/bookings/:id` через **специальный API-клиент** (подробное руководство — в презентации [`4.2 webinar-api-testing-tools.pdf`](./4.2%20webinar-api-testing-tools.pdf)):
   - **Postman** ([postman.com/downloads](https://www.postman.com/downloads/)) — рекомендуемый десктоп-клиент (выбирайте `Body -> raw -> JSON`, **не** `x-www-form-urlencoded`);
   - **Thunder Client** или **REST Client** (`.http`-файлы) — расширения прямо внутри VS Code без регистрации;
   - **Bruno** ([usebruno.com](https://www.usebruno.com/)) или **Insomnia** — лёгкие локальные альтернативы Postman;
   - Либо без установки программ — в консоли браузера (`F12 -> Console` на странице `http://localhost:3000`):
   ```javascript
   fetch('/api/bookings', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ roomId: 1, bookingDate: '2026-12-29', hours: 2, comment: 'Тест' })
   }).then(function (r) { return r.json(); }).then(console.log);
   ```

---

## Обратная связь

Разбираем: что произойдёт, если забыть вызвать `next()` внутри middleware, и зачем нужен `express.json()`.
