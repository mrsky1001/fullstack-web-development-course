# Вебинар 10. Подключение БД к серверу и настройка клиентской части (каталог и вход)

## План занятия

- Как связать нашу БД `smartoffice` с сервером Node.js (`config/db.js`).
- Проверка подключения к MySQL и разбор частых ошибок.
- Как настроить клиентскую часть (`frontend/js/`) для работы с таблицами `rooms` и `users`:
  - загрузка каталога и описания комнаты из MySQL (`catalog.js`, `filters.js`);
  - регистрация, вход, выход и проверка сессии через БД (`auth.js`, `navigation.js`).
- Проверка реальных записей в MySQL Workbench сразу после действий на сайте.
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор стыковки полей БД и клиента (3 мини-урока)](0.%20theory-step-by-step/README.md)** — сверка 4 параметров подключения, таблица переименования полей `data.js -> MySQL` и устройство `bcryptjs`-хеша.

---
## О занятии

На параллельном курсе Бэкенда (Вебинар 8) клиентские запросы `fetch()` уже подключены к API. На Вебинарах 10 и 11 курса «Базы данных» разбираем всю связку со стороны базы данных: шаг за шагом проверяем каждый клиентский модуль и сразу смотрим в **MySQL Workbench**, как действия на сайте читают и меняют строки в таблицах `rooms` и `users`.

Рабочий проект находится в папке [`../../03. backend/webinar-08-frontend-backend-integration/1. practice-smart-office/`](../../03.%20backend/webinar-08-frontend-backend-integration/1.%20practice-smart-office/) — сегодня по шагам проверяем и настраиваем каждую связку.

---

## Шаг 1. Подключаем БД `smartoffice` к серверу (`backend/config/db.js`)

Откройте файл `backend/config/db.js` и проверьте 4 настройки подключения:

```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'admin',       // <-- укажите ваш пароль от MySQL
  database: 'smartoffice', // <-- имя нашей базы из schema.sql
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10
});
```

Запустите сервер из папки `backend/`:
```bash
npm install
npm start
```

В консоли должны появиться **две** строчки:
- `Сервер СмартОфис запущен: http://localhost:3000`
- `MySQL подключена успешно (база данных: smartoffice)`

### Если появилась ошибка подключения:
| Ошибка в консоли | Что делать |
|---|---|
| `ECONNREFUSED` | Запустите службу MySQL (`Win + R` → `services.msc` → `MySQL80` → Запустить) |
| `ER_ACCESS_DENIED_ERROR` | Неправильный пароль — исправьте `password` в `backend/config/db.js` |
| `ER_BAD_DB_ERROR` | База `smartoffice` ещё не создана — выполните `schema.sql` и `seed.sql` в Workbench |

---

## Шаг 2. Настраиваем клиентскую часть для работы с таблицей `rooms`

В файле `js/data.js` комнаты хранились прямо в клиентском коде (массив `OFFICE_ROOMS`). Чтобы каталог загружался из базы данных MySQL:

1. **Убираем `<script src="/js/data.js"></script>`** из всех HTML-страниц и удаляем файл `js/data.js` (он больше не нужен).
2. **В `frontend/js/catalog.js`** загружаем комнаты с сервера через `fetch('/api/rooms')`:
   ```javascript
   const response = await fetch('/api/rooms');
   loadedRooms = await response.json();
   renderCatalog(loadedRooms);
   ```
   А на странице описания комнаты (`room-details.html?id=1`) запрашиваем одну комнату по её `id`:
   ```javascript
   const response = await fetch('/api/rooms/' + encodeURIComponent(roomId));
   const room = await response.json();
   ```
3. **В `frontend/js/filters.js`** поиск и сортировка работают по массиву `loadedRooms`, который пришёл с сервера из MySQL.

### Проверяем в связке с MySQL Workbench:
1. Откройте `http://localhost:3000/pages/catalog.html` — вы увидите 6 комнат из БД.
2. Попробуйте поменять цену комнаты `id = 1` в MySQL Workbench (`UPDATE rooms SET price = 490 WHERE id = 1;`) и обновить страницу в браузере (F5) — цена на сайте сразу поменяется. Потом верните `450.00`.

---

## Шаг 3. Настраиваем клиентскую часть для работы с таблицей `users`

Учётные записи хранятся в таблице `users`, поэтому `localStorage` для логинов и паролей не используется:

1. **Регистрация в `frontend/js/auth.js`** отправляет данные формы на сервер:
   ```javascript
   const response = await fetch('/api/auth/register', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     credentials: 'include',
     body: JSON.stringify({
       login: loginValue,
       password: passwordValue,
       fullName: nameValue,
       email: emailValue,
       phone: phoneValue
     })
   });
   ```
2. **Вход в `frontend/js/auth.js`** отправляет логин и пароль на `POST /api/auth/login` с параметром **`credentials: 'include'`** (он говорит браузеру сохранить и передавать cookie сессии).
3. **Шапка сайта в `frontend/js/navigation.js`** при открытии каждой страницы спрашивает у сервера `GET /api/auth/check`:
   - если `data.authorized` — показывает пункт «Мои бронирования» и кнопку `Имя (Выйти)`;
   - по клику на «Выйти» отправляет `POST /api/auth/logout`.

### Проверяем в MySQL Workbench:
Откройте `http://localhost:3000/pages/register.html`, зарегистрируйте нового пользователя (например, `user1`), а затем выполните скрипт [`1. practice-smart-office/sql/check-after-site-actions.sql`](./1.%20practice-smart-office/sql/check-after-site-actions.sql) в MySQL Workbench — вы увидите новую строку в таблице `users` и убедитесь, что вместо пароля там хранится `bcryptjs`-хеш.

---

## Обратная связь

Проверяем, у всех ли каталог загружается из MySQL, работает регистрация нового пользователя и вход под `admin / 12345` с сохранением имени в шапке после F5.
