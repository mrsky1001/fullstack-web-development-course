# Вебинар 6. Соединение MySQL и Node.js

## План занятия

- Установка драйвера `mysql2` и `cors`.
- Настройка подключения к базе данных `smartoffice` (`backend/config/db.js`).
- Защита от SQL-инъекций: параметризованные запросы с вопросительным знаком `?`.
- Перевод контроллеров `roomController.js` и `bookingController.js` с `mockData` на реальную MySQL.
- Проверка связи через `GET /api/health` и `GET /api/rooms`.
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор азов async/await и try/catch (4 мини-урока)](0.%20theory-step-by-step/README.md)** — почему запросы к БД асинхронные, как работают `async`/`await`, `try/catch`, `queryResult[0]` и защита `?`.

---
## О занятии

На параллельном курсе «Базы данных» к 6-й неделе у нас уже создана база **`smartoffice`** и наполнены 5 таблиц (`users`, `rooms`, `equipment`, `room_equipment`, `bookings`).

На этом занятии подключаем сервер Express к базе данных MySQL (вместо файла `data/mockData.js` используем `config/db.js`). Теперь все комнаты и бронирования читаются и сохраняются прямо на диске в базе данных — после перезапуска сервера данные больше не исчезают.

---

## 1. Подключение к MySQL (`backend/config/db.js`)

Устанавливаем пакеты:
```bash
npm install mysql2 cors
```

В файле [`1. practice-smart-office/backend/config/db.js`](./1.%20practice-smart-office/backend/config/db.js) создаём пул подключений:
```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'admin',       // поменяйте на ваш пароль от MySQL
  database: 'smartoffice',
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10
});
```
И экспортируем `pool.promise()`, чтобы удобно ждать ответ через `await db.query(...)` и брать массив строк из `queryResult[0]`.

---

## 2. Безопасные SQL-запросы (`?`)

Никогда не склеивайте переменные от пользователя прямо в SQL-строку через `+`! Всегда подставляйте их через вопросительный знак `?` и массив параметров:

```javascript
// ПРАВИЛЬНО и безопасно:
const queryResult = await db.query(ROOMS_SELECT_SQL + ' WHERE r.id = ? GROUP BY r.id', [roomId]);
const rooms = queryResult[0];
```

---

## 3. Как устроены контроллеры

- [`1. practice-smart-office/backend/controllers/roomController.js`](./1.%20practice-smart-office/backend/controllers/roomController.js) — асинхронные методы `getAll` и `getById` читают комнаты из `rooms` и собирают оснащение из `room_equipment` + `equipment` (`LEFT JOIN` + `GROUP_CONCAT`).
- [`1. practice-smart-office/backend/controllers/bookingController.js`](./1.%20practice-smart-office/backend/controllers/bookingController.js) — методы `getAll`, `create` и `remove` работают с таблицей `bookings` (используются `JOIN rooms` и `DATE_FORMAT`).
  > **Почему здесь `const userId = 1;`:** регистрация и сессии добавляются на следующем Вебинаре 7, поэтому на этом занятии заявки записываются на тестовый аккаунт `admin` (`id = 1`). На Вебинаре 7 вместо `1` подставляется `req.session.userId` из активной сессии.

---

## 4. Как запустить и проверить

1. Убедитесь, что в MySQL Workbench выполнены [`1. practice-smart-office/database/schema.sql`](./1.%20practice-smart-office/database/schema.sql) и [`1. practice-smart-office/database/seed.sql`](./1.%20practice-smart-office/database/seed.sql).
2. Проверьте пароль `password` в [`1. practice-smart-office/backend/config/db.js`](./1.%20practice-smart-office/backend/config/db.js).
3. Запустите сервер:
   ```bash
   cd "1. practice-smart-office/backend"
   npm install
   npm run dev
   ```
4. Проверьте в браузере:
   - `http://localhost:3000/api/health` → `{ "status": "ok", "database": "connected" }`;
   - `http://localhost:3000/api/rooms` → 6 комнат из MySQL;
   - `http://localhost:3000/api/rooms/1` → комната «Мини-офис Focus»;
   - `http://localhost:3000/api/bookings` → 6 тестовых заявок из MySQL.

---

## Обратная связь

Проверяем, у всех ли в консоли написалось `MySQL подключена успешно`, и разбираем, зачем писать `await db.query(..., [roomId])` со знаком `?`.
