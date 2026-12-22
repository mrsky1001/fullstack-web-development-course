# Вебинар 8. Настройка клиентской части и соединение с сервером и БД

## План занятия

- Как перевести клиентскую часть (`frontend/`) с `data.js` и `localStorage` на реальный сервер и MySQL.
- Пошаговая настройка всех 6 клиентских модулей (`catalog.js`, `filters.js`, `auth.js`, `navigation.js`, `booking.js`, `my-bookings.js`).
- Настройка CORS и зачем в `fetch` писать `credentials: 'include'`.
- Отладка запросов и cookie в Chrome DevTools (`F12 -> Network` и `Application`).
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор азов fetch() в браузере (4 мини-урока)](0.%20theory-step-by-step/README.md)** — `fetch` (`GET` и `POST`), проверка `response.ok` и кода `401`, разбор строки из БД через `.split(',')`.

---
## О занятии

Сервер уже отдаёт список комнат, регистрирует пользователей, ведёт сессии и сохраняет бронирования в MySQL. На этом занятии подключаем к нему клиентскую часть (`frontend/`), чтобы все 7 страниц сайта читали и сохраняли данные через API и базу данных.

---

## Что убираем из папки `frontend/`

1. Файл **`frontend/js/data.js`** и тег `<script src="/js/data.js"></script>` со всех HTML-страниц — вместо него комнаты приходят с сервера (`GET /api/rooms`).
2. Обращения к **`localStorage`** и жёстко заданную проверку `admin / 12345` в клиентском JS — регистрацию и вход теперь проверяет сервер в таблице `users`.
3. Все страницы открываем только по адресу **`http://localhost:3000`** (а не двойным кликом по HTML-файлу), иначе браузер не сможет отправить запрос на `/api/...` и сохранить cookie.

---

## Соответствие полей: массив `OFFICE_ROOMS` (`data.js`) → таблица MySQL `rooms`

При переходе с клиентского массива на сервер сервер возвращает столбцы таблицы MySQL `rooms`. Ниже — что и на какое имя меняется в файлах `catalog.js`, `filters.js` и `booking.js`:

| Поле в `OFFICE_ROOMS` (`data.js`) | Поле из MySQL (`GET /api/rooms`) | Как использовать в клиентском JS |
|---|---|---|
| `id: 'focus-1'` (строка) | `id: 1` (число `INT`) | `room.id` (ссылки вида `?id=1`) |
| `room.title` | `room.name` | `room.name` |
| `room.pricePerHour` (`450`) | `room.price` (`"450.00"`) | `room.price` (можно сразу умножать: `room.price * hours`) |
| `room.capacity` (`'до 15 человек'`) | `room.capacity` (`15`, `INT`) | `'до ' + room.capacity + ' чел.'` |
| `room.area` (`'45 м²'`) | `room.area` (`"45.00"`, `DECIMAL`) | `room.area + ' м²'` |
| `room.equipment` (массив `['Wi-Fi', ...]`) | `room.equipment` (собирается из `room_equipment` + `equipment` через `GROUP_CONCAT`) | `room.equipment.split(', ')` |
| `room.image` (`'../img/room-1.jpg'`) | `room.image` (`'img/room-1.jpg'`) | `'/' + room.image` |
| `room.isPopular` (`true` / `false`) | `room.isPopular` (`1` / `0`) | `room.isPopular === 1` |

---

## Пошаговая настройка клиентских JS-модулей

### 1. Каталог и описание комнаты (`frontend/js/catalog.js` и `filters.js`)
- Заводим общий массив `let loadedRooms = [];`.
- При открытии каталога загружаем комнаты из MySQL:
  ```javascript
  const response = await fetch('/api/rooms');
  loadedRooms = await response.json();
  renderCatalog(loadedRooms);
  ```
- На странице описания (`room-details.html?id=1`) запрашиваем конкретную комнату:
  ```javascript
  const response = await fetch('/api/rooms/' + encodeURIComponent(roomId));
  const room = await response.json();
  ```
- В `filters.js` поиск по названию и сортировка по цене работают по массиву `loadedRooms`, загруженному с сервера.

### 2. Регистрация и вход (`frontend/js/auth.js`)
- Форма регистрации отправляет `POST /api/auth/register` с `JSON.stringify({ login, password, fullName, email, phone })`.
- Форма входа отправляет `POST /api/auth/login` с `JSON.stringify({ login, password })` и параметром **`credentials: 'include'`** (чтобы браузер сохранил и передавал cookie сессии `connect.sid`).
- При успешном входе перенаправляем пользователя в каталог (`/pages/catalog.html`); при ошибке показываем сообщение от сервера в `.form-alert`.

### 3. Динамическая шапка и выход (`frontend/js/navigation.js`)
- При открытии **каждой** страницы проверяем сессию:
  ```javascript
  const response = await fetch('/api/auth/check', { credentials: 'include' });
  const data = await response.json();
  ```
- Если `data.authorized`:
  - показываем пункт меню «Мои бронирования»;
  - меняем кнопку «Войти» на `Имя (Выйти)` и по клику шлём `POST /api/auth/logout`.
- Если не авторизован — скрываем «Мои бронирования» и оставляем кнопку «Войти».

### 4. Оформление бронирования (`frontend/js/booking.js`)
- Сначала проверяем `GET /api/auth/check` — гостя сразу отправляем на `/pages/login.html`.
- Загружаем комнаты через `GET /api/rooms` и наполняем `<select id="roomSelect">`.
- Калькулятор считает сумму при вводе часов, а при отправке формы уходит запрос `POST /api/bookings` (`credentials: 'include'`). Итоговую сумму сервер пересчитывает повторно по цене из базы данных, чтобы её нельзя было подменить в браузере.
- Если сервер вернул `201`, показываем номер заявки `#` из `data.bookingId`.

### 5. «Мои бронирования» и отмена (`frontend/js/my-bookings.js`)
- Проверяем `GET /api/auth/check`, затем запрашиваем `GET /api/bookings/my` (`credentials: 'include'`).
- По клику на кнопку «Отменить» отправляем `DELETE /api/bookings/:id` (`credentials: 'include'`) и заново загружаем список.

---

## Отладка в Chrome DevTools (F12)

1. Вкладка **Network** (фильтр `Fetch/XHR`) — виден каждый запрос (`/api/rooms`, `/api/auth/login`, `/api/bookings`), его статус (`200`, `201`, `400`, `401`) и JSON-ответ.
2. Вкладка **Application → Cookies → `http://localhost:3000`** — после входа появляется cookie **`connect.sid`** с флагом `HttpOnly`.
3. Вкладка **Console** — не должно быть ни одной красной ошибки.

---

## Как запустить

```bash
cd "1. practice-smart-office/backend"
npm install
npm run dev
```
Откройте `http://localhost:3000`, войдите под `admin` / `12345` или зарегистрируйте нового пользователя, оформите бронирование и отмените его в «Моих бронированиях».

---

## Обратная связь

Проверяем, почему без `credentials: 'include'` сессия не передаётся, и почему нельзя открывать `index.html` напрямую с диска (`file:///`).
