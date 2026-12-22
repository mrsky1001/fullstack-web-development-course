# Шаг 3. Защита закрытых маршрутов с помощью `authMiddleware`

**Файл с кодом:** `server.js`

---

## Зачем нужен защитный `middleware`

В любом веб-приложении есть открытые страницы (каталог комнат, главная страница) и **закрытые разделы**, куда нельзя пускать гостей без входа в аккаунт (оформление бронирования, просмотр и отмена «Моих бронирований»).

Чтобы не дублировать одну и ту же проверку входа в каждом закрытом маршруте, мы пишем короткую функцию-охранник **`authMiddleware`**:
```javascript
function authMiddleware(req, res, next) {
  if (req.session && req.session.userId) {
    next(); // Пользователь вошёл — пропускаем к обработчику маршрута
  } else {
    const unauthorizedResponse = { error: 'Доступ закрыт! Сначала откройте /quick-login' };
    res.status(401).json(unauthorizedResponse);
  }
}
```

### Как работает проверка `if (req.session && req.session.userId)`
- Если пользователь уже выполнил вход, в его серверной сессии лежит свойство `req.session.userId`. Охранник вызывает **`next()`**, и Express запускает основной код закрытого маршрута.
- Если пользователь не входил (или уже вышел), `req.session.userId` отсутствует. Охранник **не вызывает `next()`**, а сразу прерывает запрос и возвращает статус **`401 Unauthorized`** («Необходимо авторизоваться»).

---

## Как подключить защиту только к нужным маршрутам

На Вебинаре 4 мы подключали `middleware` через `app.use(...)` ко всем адресам сразу. Но `authMiddleware` нельзя вешать на весь сайт — иначе гость не смог бы открыть даже страницу входа или каталог!

Поэтому `authMiddleware` передают **вторым аргументом прямо в конкретный закрытый маршрут**:
```javascript
app.get('/secret', authMiddleware, function (req, res) {
  const secretResponse = {
    secretData: 'Секретный кабинет открыт!',
    userId: req.session.userId,
    userName: req.session.userName
  };
  return res.json(secretResponse);
});
```
Express выполняет функции строго слева направо: сначала запускает `authMiddleware`, и только если тот вызвал `next()`, доходит до `function (req, res)`.

---

## Полный жизненный цикл входа и выхода в `server.js`

В этом файле собраны три маршрута, показывающие всю схему целиком:
1. **`GET /secret`** — закрытый маршрут (защищён `authMiddleware`).
2. **`GET /quick-login`** — имитирует успешный вход: записывает `req.session.userId = 7` и `req.session.userName = 'Иван Петров'`.
3. **`GET /quick-logout`** — выполняет выход: вызывает `req.session.destroy(...)` (удаляет ячейку сессии в памяти сервера) и `res.clearCookie('connect.sid')` (удаляет номерок в браузере).

**Связь с проектом «СмартОфис»:** точно такой же `authMiddleware.js` защищает все маршруты бронирований (`POST /api/bookings`, `GET /api/bookings/my`, `DELETE /api/bookings/:id`) в `backend/routes/bookingRoutes.js`.

---

## Как запустить и проверить

1. В папке `step-03-simple-guard-middleware` запустите сервер:
   ```bash
   node server.js
   ```
2. Пройдите 4 шага по порядку в одном окне браузера:
   - Откройте `http://localhost:4033/secret` → доступ закрыт, статус **`401`**.
   - Откройте `http://localhost:4033/quick-login` → сервер запишет данные в сессию и выдаст cookie.
   - Снова откройте `http://localhost:4033/secret` → теперь кабинет открыт, видны `userId: 7` и `userName: "Иван Петров"` (статус **`200`**).
   - Откройте `http://localhost:4033/quick-logout`, а затем ещё раз `/secret` → доступ снова закрыт (**`401`**).
3. Остановите сервер нажатием **`Ctrl + C`**.
