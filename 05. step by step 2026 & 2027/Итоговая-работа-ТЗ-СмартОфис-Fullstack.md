# Итоговая практическая работа (Fullstack)

## Техническое задание на разработку интернет-портала бронирования офисных комнат «СмартОфис» (Frontend + Backend + MySQL)

---

## Описание задания

Разработать fullstack веб-приложение интернет-портала бронирования офисных комнат в коворкинге **«СмартОфис»**, объединяющее клиентскую часть (Frontend), серверную часть (Backend на Node.js + Express) и базу данных (MySQL).

Все основные сценарии — загрузка каталога комнат, регистрация, авторизация, оформление и отмена бронирований — должны работать через собственный REST API и сохраняться в базе данных MySQL.

---

## Цели работы

- Освоить проектирование реляционной базы данных в MySQL Workbench (ER-диаграмма → генерация SQL через `Forward Engineer`) и выполнение основных SQL-запросов (`CREATE`, `INSERT`, `SELECT`, `WHERE`, `UPDATE`, `DELETE`, `ORDER BY`, `GROUP BY`, `JOIN`).
- Освоить создание REST API на Node.js и Express с разделением на маршруты, контроллеры и middleware.
- Реализовать регистрацию и сессионную авторизацию пользователей с хешированием паролей (`bcryptjs` + `express-session`).
- Обеспечить полную интеграцию клиентской части (Frontend) с серверной частью (Backend) и базой данных MySQL без `data.js` и `localStorage`.

---

## 1. Технологии и зависимости

### 1.1. Клиентская часть (Frontend)
- HTML5 (семантические теги: `header`, `main`, `footer`, `nav`, `section`)
- CSS3 (единая таблица стилей `style.css`, палитра из 3–5 цветов, Flexbox или Grid, корректное отображение на экранах шириной от `1200px`)
- JavaScript (Vanilla JS, запросы к серверу через `fetch`)

### 1.2. Серверная часть (Backend)
Использовать следующий набор библиотек:
- `express` — веб-фреймворк и раздача статики `frontend/`
- `mysql2` — пул подключений к MySQL с промисами (`async/await`)
- `express-session` — серверные сессии и cookie (`connect.sid`)
- `bcryptjs` — хеширование и проверка паролей
- `cors` — настройка кросс-доменных запросов с поддержкой cookie (`credentials: true`)
- `nodemon` — автоперезапуск сервера при разработке (`npm run dev`)

### 1.3. База данных (MySQL)
- MySQL Server 8.x (кодировка `utf8mb4`, сравнение `utf8mb4_unicode_ci`)
- MySQL Workbench (ER-диаграмма + `Forward Engineer` / `Reverse Engineer`)

---

## 2. Требования к базе данных (`smartoffice`)

База данных должна быть спроектирована в MySQL Workbench в виде ER-диаграммы и содержать **5 связанных таблиц**:

1. **`users`** — зарегистрированные пользователи:
   - `id` (`INT`, `PRIMARY KEY`, `AUTO_INCREMENT`)
   - `login` (`VARCHAR(50)`, `NOT NULL`, `UNIQUE`)
   - `password` (`VARCHAR(255)`, `NOT NULL` — хранится `bcryptjs`-хеш, не открытый пароль!)
   - `fullName` (`VARCHAR(150)`, `NOT NULL`)
   - `email` (`VARCHAR(100)`, `NOT NULL`, `UNIQUE`)
   - `phone` (`VARCHAR(20)`, `NOT NULL`)
   - `createdAt` (`DATETIME`, `DEFAULT CURRENT_TIMESTAMP`)
2. **`rooms`** — офисные комнаты каталога (минимум 6 комнат в `seed.sql`):
   - `id` (`INT`, `PRIMARY KEY`, `AUTO_INCREMENT`)
   - `name` (`VARCHAR(200)`), `description` (`TEXT`), `price` (`DECIMAL(10,2)`, `CHECK > 0`), `capacity` (`INT`, `CHECK > 0`), `area` (`DECIMAL(6,2)`, `CHECK > 0`), `image`, `isPopular`, `createdAt`
3. **`equipment`** — справочник оснащения и удобств (вынесено из строкового списка для соблюдения 1НФ):
   - `id` (`INT`, `PRIMARY KEY`, `AUTO_INCREMENT`)
   - `name` (`VARCHAR(100)`, `NOT NULL`, `UNIQUE`)
4. **`room_equipment`** — таблица-связка `M:N` между комнатами и оснащением:
   - `roomId` (`INT`, `NOT NULL`, `FOREIGN KEY → rooms(id) ON DELETE CASCADE`)
   - `equipmentId` (`INT`, `NOT NULL`, `FOREIGN KEY → equipment(id) ON DELETE CASCADE`)
   - составной первичный ключ `PRIMARY KEY (roomId, equipmentId)`
5. **`bookings`** — заявки на бронирование:
   - `id` (`INT`, `PRIMARY KEY`, `AUTO_INCREMENT`)
   - `userId` (`INT`, `NOT NULL`, `FOREIGN KEY → users(id) ON DELETE CASCADE`)
   - `roomId` (`INT`, `NOT NULL`, `FOREIGN KEY → rooms(id) ON DELETE CASCADE`)
   - `bookingDate` (`DATE`, `NOT NULL`)
   - `hours` (`INT`, `NOT NULL`, `CHECK (hours BETWEEN 1 AND 24)`)
   - `totalPrice` (`DECIMAL(10,2)`, `NOT NULL`, `CHECK > 0`)
   - `comment` (`TEXT`, `DEFAULT NULL`)
   - `createdAt` (`DATETIME`, `DEFAULT CURRENT_TIMESTAMP`)

Вместе с базой должны быть подготовлены:
- файл ER-диаграммы (`smartoffice.mwb` и/или экспорт в `.png`);
- SQL-скрипт создания структуры (`database/schema.sql`, полученный из ER-диаграммы);
- SQL-скрипт начального наполнения (`database/seed.sql`: 6 комнат, 12 позиций оснащения, 27 связей `room_equipment`, 3 тестовых пользователя включая `admin` / `12345` с bcrypt-хешем и 6 тестовых бронирований).

---

## 3. Требования к серверной части (Backend API)

Сервер работает на порту `3000` (`http://localhost:3000`), раздаёт файлы из папки `frontend/` через `express.static` и предоставляет следующие маршруты API:

### 3.1. Проверка работоспособности
- `GET /api/health` — проверка работы сервера и подключения к MySQL (`SELECT 1`).

### 3.2. Регистрация и авторизация (`/api/auth`)
- `POST /api/auth/register` — валидация полей, проверка уникальности логина и email, хеширование пароля (`bcryptjs`), сохранение пользователя в таблицу `users`.
- `POST /api/auth/login` — поиск пользователя в `users`, проверка пароля через `bcrypt.compare`, сохранение `userId`, `userLogin`, `userName` в серверной сессии (`req.session.save`).
- `POST /api/auth/logout` — завершение сессии (`req.session.destroy`) и очистка cookie `connect.sid`.
- `GET /api/auth/check` — возврат статуса авторизации (`authorized: true/false` и данных пользователя для шапки сайта).

### 3.3. Офисные комнаты (`/api/rooms`)
- `GET /api/rooms` — список всех офисных комнат из таблицы `rooms` с оснащением (`LEFT JOIN room_equipment`, `LEFT JOIN equipment`, `GROUP_CONCAT`).
- `GET /api/rooms/:id` — получение одной комнаты по `id` с оснащением (при неверном ID — `400`, если не найдена — `404`).

### 3.4. Бронирования (`/api/bookings`)
**Важное условие:** все маршруты `/api/bookings*` защищены middleware авторизации (`authMiddleware`) и без активной сессии возвращают код **`401 Unauthorized`**.
- `POST /api/bookings` — создание нового бронирования для `req.session.userId` (валидация даты не в прошлом и часов `1..24`; итоговая стоимость `totalPrice` пересчитывается на сервере по актуальной цене из таблицы `rooms`).
- `GET /api/bookings/my` — получение бронирований только текущего пользователя (`JOIN rooms`, дата через `DATE_FORMAT(..., '%Y-%m-%d')`).
- `DELETE /api/bookings/:id` — отмена только собственного бронирования (`WHERE id = ? AND userId = ?`).

### 3.5. Middleware авторизации
- Реализована функция `authMiddleware` в `backend/middleware/authMiddleware.js`, проверяющая `req.session && req.session.userId` и возвращающая `401` для неавторизованных пользователей.

---

## 4. Требования к клиентской части (Frontend) и её интеграции

Шапка и подвал унифицированы на всех 7 страницах. Файл `js/data.js` и сохранение данных в `localStorage` **удаляются** — все операции выполняются через серверный API (`fetch` с `credentials: 'include'` для авторизованных запросов).

1. **Главная страница (`index.html`):**
   - Шапка с логотипом, названием «СмартОфис», ссылками «Главная», «Каталог», динамическим пунктом «Мои бронирования» (виден только после входа) и кнопкой «Войти» / `Имя (Выйти)` (проверка через `GET /api/auth/check`).
   - Слайдер с 4 изображениями (автосмена каждые 3 секунды + ручное управление стрелками и точками).
   - Секция «Популярные офисные комнаты» (3 карточки с переходом на описание и бронирование, кнопка «Больше офисов»).
   - Подвал с контактами.
2. **Страница регистрации (`pages/register.html`):**
   - Поля: логин, пароль, подтверждение пароля, ФИО, email, телефон.
   - Клиентская валидация с подсветкой неверных полей (`.is-invalid`) и отправка `POST /api/auth/register`. Вывод уведомления об успехе или текста ошибки от сервера (например, «Этот логин уже занят»).
3. **Страница авторизации (`pages/login.html`):**
   - Поля: «Логин» и «Пароль».
   - Отправка `POST /api/auth/login` (с `credentials: 'include'`). При неверных данных — вывод сообщения «Неверный логин или пароль», при успехе — переход в каталог.
4. **Страница каталога (`pages/catalog.html`):**
   - Загрузка списка комнат с сервера (`GET /api/rooms`).
   - Живой поиск по названию и сортировка по цене (по возрастанию / по убыванию).
   - Кнопки «Подробнее» (на `room-details.html?id=...`) и «Забронировать» (на `booking.html?id=...`).
5. **Страница описания комнаты (`pages/room-details.html`):**
   - Загрузка одной комнаты по параметру `?id=...` через `GET /api/rooms/:id` (фото, описание, вместимость, площадь, список удобств, цена, кнопка «Забронировать»).
6. **Страница бронирования (`pages/booking.html`):**
   - Доступна только авторизованным пользователям (гость перенаправляется на `login.html`).
   - Выбор комнаты (`<select>` из `GET /api/rooms`), выбор даты (`input type="date"`, не раньше сегодняшнего дня), количество часов (`1..24`), комментарий.
   - Мгновенный расчёт стоимости в реальном времени и отправка `POST /api/bookings`. При успехе — вывод номера заявки (`#X`) и переход в «Мои бронирования».
7. **Страница «Мои бронирования» (`pages/my-bookings.html`):**
   - Доступна только авторизованным пользователям.
   - Загрузка заявок текущего пользователя через `GET /api/bookings/my`. Если список пуст — сообщение «У вас пока нет активных бронирований».
   - Кнопка «Отменить» для каждой заявки (`DELETE /api/bookings/:id`) с обновлением списка.

---

## 5. Рекомендуемая структура проекта

Имя основного каталога: `<фамилия>-<имя>-smartoffice`

```text
<фамилия>-<имя>-smartoffice/
├── database/
│   ├── smartoffice.mwb             # ER-диаграмма MySQL Workbench (и/или .png)
│   ├── schema.sql                  # Скрипт создания БД smartoffice и 5 таблиц
│   └── seed.sql                    # 6 комнат, 12 позиций оснащения, 3 пользователя и 6 заявок
├── backend/
│   ├── package.json                # Зависимости и скрипты start / dev (nodemon)
│   ├── server.js                   # Точка входа Express (порт 3000)
│   ├── config/
│   │   └── db.js                   # Пул подключений mysql2
│   ├── middleware/
│   │   └── authMiddleware.js       # Проверка сессии (401)
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth/*
│   │   ├── roomRoutes.js           # /api/rooms/*
│   │   └── bookingRoutes.js        # /api/bookings/*
│   └── controllers/
│       ├── authController.js       # register, login, logout, check
│       ├── roomController.js       # getAll, getById
│       └── bookingController.js    # create, getMyBookings, remove
└── frontend/
    ├── index.html
    ├── pages/
    │   ├── catalog.html
    │   ├── room-details.html
    │   ├── booking.html
    │   ├── my-bookings.html
    │   ├── register.html
    │   └── login.html
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── navigation.js
    │   ├── slider.js
    │   ├── catalog.js
    │   ├── filters.js
    │   ├── booking.js
    │   ├── my-bookings.js
    │   ├── auth.js
    │   └── main.js
    └── img/
```

---

## 6. Технические требования и сдача работы

- Чёткая и аккуратная структура папок без дублирования кода и лишних отладочных логов.
- Все SQL-запросы используют параметризацию (`?`) для защиты от SQL-инъекций.
- Запуск проекта выполняется командой `npm run dev` (с `nodemon`) или `npm start`.
- В браузере (`F12 → Console`) нет критических ошибок JS, корректно отображается кириллица (UTF-8).
- На проверку отправляется ZIP-архив **`<фамилия-имя-web-app>.zip`** (например, `ivanov-ivan-web-app.zip`), содержащий:
  - клиентскую часть (`frontend/`), серверную часть (`backend/`) и папку `database/` (ER-диаграмма + `schema.sql` + `seed.sql`);
  - **ВАЖНО:** НЕ добавляйте в архив папки **`node_modules/`**, **`.idea/`** и временные файлы — иначе архив превысит ограничение **10 МБ**.
- **Видеодемонстрация:** приложите короткую запись экрана (1–2 минуты, максимум 5 МБ, звук необязателен), где показаны код в редакторе, запуск сервера (`npm run dev`), открытие `http://localhost:3000` и прохождение основных сценариев (каталог → регистрация → вход → бронирование → «Мои бронирования» и отмена → проверка записей в MySQL Workbench).

