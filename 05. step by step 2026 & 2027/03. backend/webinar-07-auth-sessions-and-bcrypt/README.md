# Вебинар 7. Регистрация и авторизация (bcryptjs и express-session)

## План занятия

- Почему пароли нельзя хранить в открытом виде — хеширование с `bcryptjs`.
- Как работают серверные сессии и cookie (`express-session`).
- Создание `authController.js` (`register`, `login`, `logout`, `check`) и `authRoutes.js`.
- Защита маршрутов с помощью `authMiddleware.js` (код `401`).
- Привязка бронирований к текущему пользователю (`req.session.userId`).
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор азов хеширования и сессий (3 мини-урока)](0.%20theory-step-by-step/README.md)** — `bcrypt.hash` и `bcrypt.compare`, счётчик визитов на `express-session` и проверка `authMiddleware`.

---
## О занятии

Для регистрации и входа используются две библиотеки:
1. **`bcryptjs`** — превращает пароль `'12345'` в необратимый хеш `'$2a$10$...'` при регистрации и проверяет пароль при входе (`bcrypt.compare`).
2. **`express-session`** — создаёт на сервере «карточку гостя» (`req.session`), кладёт туда `userId`, `userLogin`, `userName` и отправляет браузеру защищённую cookie `connect.sid`.

> **Как не перегрузиться на этом занятии:** мы делим работу на 2 простых этапа:
> - **Этап 1 (готовые короткие помощники по 8–12 строк):** `authMiddleware.js` (проверка входа), `check` и `logout` — они совсем маленькие и разбираются за 5 минут.
> - **Этап 2 (главная практика урока):** пишем две основные функции — регистрацию (`register` с `bcrypt.hash`) и вход (`login` с `bcrypt.compare` и записью в `req.session`).

---

## 1. Как работает регистрация и вход по шагам

### Регистрация (`POST /api/auth/register`)
1. Проверяем, что поля `login`, `password`, `fullName`, `email`, `phone` заполнены корректно.
2. Проверяем в MySQL, не занят ли логин или email (`SELECT id, login, email FROM users WHERE login = ? OR email = ?`).
3. Хешируем пароль: `const hashedPassword = await bcrypt.hash(password, 10);`.
4. Записываем нового пользователя в таблицу `users` (`INSERT INTO users ...`) и возвращаем `201 Created`.

### Вход (`POST /api/auth/login`)
1. Ищем пользователя по логину: `SELECT * FROM users WHERE login = ?`.
2. Сравниваем пароль с хешем: `const isMatch = await bcrypt.compare(password, user.password);`.
3. Сохраняем данные в сессии (`req.session.userId = user.id;`) и вызываем `req.session.save(...)`, чтобы cookie успела записаться до перехода на другую страницу.

### Защита маршрутов (`backend/middleware/authMiddleware.js`)
Всего 10 строк понятного кода:
```javascript
function authMiddleware(req, res, next) {
  if (req.session && req.session.userId) {
    next();
  } else {
    res.status(401).json({ error: 'Необходимо авторизоваться' });
  }
}
```
Теперь все 3 маршрута в [`1. practice-smart-office/backend/routes/bookingRoutes.js`](./1.%20practice-smart-office/backend/routes/bookingRoutes.js) защищены `authMiddleware`:
- `POST /api/bookings` — берёт `req.session.userId`;
- `GET /api/bookings/my` — возвращает заявки только `WHERE b.userId = ?`;
- `DELETE /api/bookings/:id` — удаляет только `WHERE id = ? AND userId = ?`.

### Выход (`POST /api/auth/logout`) и проверка (`GET /api/auth/check`)
- `logout` вызывает `req.session.destroy(...)` и очищает cookie `res.clearCookie('connect.sid')`.
- `check` сообщает фронтенду `{ authorized: true, name: ... }` или `{ authorized: false }`.

---

## 2. Как запустить и проверить

```bash
cd "1. practice-smart-office/backend"
npm install
npm run dev
```

Проверьте в браузере (или Postman):
1. Откройте `http://localhost:3000/api/auth/check` → должно вернуть `{ "authorized": false }`.
2. Откройте `http://localhost:3000/api/bookings/my` без входа → должно вернуть статус `401` и `{ "error": "Необходимо авторизоваться" }`.
3. Проверьте вход под `admin` / `12345` из консоли DevTools (`F12 -> Console` на `http://localhost:3000`):
   ```javascript
   fetch('/api/auth/login', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     credentials: 'include',
     body: JSON.stringify({ login: 'admin', password: '12345' })
   }).then(function (r) { return r.json(); }).then(console.log);
   ```
4. После входа снова откройте `http://localhost:3000/api/bookings/my` → вернутся 2 заявки пользователя `admin`.

На Вебинаре 8 мы подключим к этому API клиентскую часть сайта «СмартОфис».

---

## Обратная связь

Закрепляем: зачем нужен `bcrypt.hash`, что хранит cookie `connect.sid` и почему `userId` при бронировании нужно брать из `req.session`, а не из `req.body`.
