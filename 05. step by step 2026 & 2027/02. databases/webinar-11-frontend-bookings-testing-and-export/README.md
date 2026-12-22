# Вебинар 11. Настройка бронирований на клиенте, сквозное тестирование и экспорт БД

## План занятия

- Настройка клиентской части для таблицы `bookings` (`booking.js`, `my-bookings.js`).
- Сквозное fullstack-тестирование всего сайта «СмартОфис» с контролем таблиц в MySQL Workbench.
- Резервное копирование БД (`Data Export` / `Data Import`) и экспорт ER-диаграммы (`Reverse Engineer` → PNG).
- Итоговый чек-лист готовности проекта и обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор защиты ключей, дат и сброса песочницы (3 мини-урока)](0.%20theory-step-by-step/README.md)** — как `FOREIGN KEY` блокирует битые заявки, зачем нужен `DATE_FORMAT` для JS и как очистить `sandbox_school`.

---
## Шаг 1. Настраиваем клиентскую часть для таблицы `bookings`

Сегодня донастраиваем последние 2 страницы сайта — «Бронирование» и «Мои бронирования» (полный готовый код лежит в [`../../03. backend/webinar-09-testing-and-final-assembly/1. practice-smart-office/`](../../03.%20backend/webinar-09-testing-and-final-assembly/1.%20practice-smart-office/)):

### 1. Страница оформления бронирования (`frontend/js/booking.js`)
- При открытии страницы проверяем `GET /api/auth/check`: если пользователь не вошёл, сразу отправляем его на `/pages/login.html`.
- Выпадающий список комнат `<select id="roomSelect">` заполняем из `GET /api/rooms`.
- При отправке формы шлём `POST /api/bookings` с `credentials: 'include'`:
  ```javascript
  const response = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      roomId: roomId,
      bookingDate: bookingDate,
      hours: hours,
      comment: comment
    })
  });
  ```
- Итоговую сумму `totalPrice` сервер пересчитает сам по цене из таблицы `rooms` и вернёт номер созданной заявки `data.bookingId`.

### 2. Страница «Мои бронирования» (`frontend/js/my-bookings.js`)
- При открытии проверяем `GET /api/auth/check`, затем загружаем заявки текущего пользователя: `GET /api/bookings/my` (сервер делает `JOIN rooms` и отдаёт только заявки этого `userId`).
- При нажатии на кнопку **«Отменить»** отправляем `DELETE /api/bookings/:id` с `credentials: 'include'` — строка удаляется прямо из таблицы `bookings` в MySQL, и список на странице обновляется.

---

## Шаг 2. Сквозное fullstack-тестирование (Браузер + Сервер + MySQL Workbench)

Откройте `http://localhost:3000` и пройдите 8 шагов подряд, проверяя каждый шаг в MySQL Workbench скриптом [`1. practice-smart-office/sql/final-check.sql`](./1.%20practice-smart-office/sql/final-check.sql):

1. **Проверка `/api/health`:** `http://localhost:3000/api/health` возвращает `{"status":"ok","database":"connected"}`.
2. **Каталог из MySQL:** на `/pages/catalog.html` отображаются 6 комнат, работают поиск, сортировка и переход на `/pages/room-details.html?id=1`.
3. **Защита от гостей:** без входа открытие `/pages/booking.html` или `/pages/my-bookings.html` перенаправляет на `/pages/login.html`, а запрос `GET /api/bookings/my` возвращает код `401`.
4. **Регистрация:** создаём нового пользователя на `/pages/register.html` → в таблице `users` появляется новая строка с `bcryptjs`-хешем; повторная регистрация с тем же логином выдаёт ошибку.
5. **Вход и сессия:** входим под новым пользователем (или `admin / 12345`) → имя появляется в шапке и не пропадает после обновления страницы (F5).
6. **Создание бронирования:** оформляем заявку на `/pages/booking.html` → получаем номер `#X`, и эта строка сразу видна в таблице `bookings` в MySQL Workbench.
7. **Мои бронирования и отмена:** на `/pages/my-bookings.html` видны только заявки текущего пользователя; жмём «Отменить» → заявка исчезает со страницы и из таблицы `bookings`.
8. **Выход:** жмём «Выйти» → сессия удалена, пункт «Мои бронирования» скрыт, в DevTools (`F12 -> Console`) нет красных ошибок.

---

## Шаг 3. Резервное копирование БД и итоговая ER-диаграмма

### Экспорт резервной копии (дамп) в MySQL Workbench
1. Откройте **Administration → Data Export**.
2. Отметьте схему **`smartoffice`** и все 5 таблиц: `users`, `rooms`, `equipment`, `room_equipment`, `bookings`.
3. Выберите **Dump Structure and Data** и **Export to Self-Contained File** (`smartoffice_backup.sql`).
4. Поставьте галочку **Include Create Schema** → нажмите **Start Export**.

### Экспорт итоговой ER-диаграммы из готовой БД
1. В верхнем меню: **`Database -> Reverse Engineer...`** (`Ctrl + R`).
2. Выберите `Local instance MySQL80` → отметьте схему **`smartoffice`** → **Execute**.
3. Сохраните картинку для защиты: **`File -> Export -> Export as PNG...`**.

Эталонные файлы для чистого развёртывания базы лежат в [`1. practice-smart-office/database/schema.sql`](./1.%20practice-smart-office/database/schema.sql) и [`1. practice-smart-office/database/seed.sql`](./1.%20practice-smart-office/database/seed.sql).

---

## Обратная связь

Подводим итоги дисциплины «Базы данных»: готово рабочее fullstack-приложение «СмартОфис» (7 страниц + сервер Express + база данных MySQL), резервная копия БД и ER-диаграмма.
