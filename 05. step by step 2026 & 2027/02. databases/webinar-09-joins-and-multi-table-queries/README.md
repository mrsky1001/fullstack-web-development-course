# Вебинар 9. Объединение таблиц (JOIN) и многотабличные запросы

## План занятия

- Зачем объединять таблицы.
- `INNER JOIN` — совпадения из обеих таблиц.
- `LEFT JOIN` — все строки из левой таблицы + совпадения из правой.
- Разбор реального запроса из страницы «Мои бронирования».
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор азов INNER JOIN и LEFT JOIN (3 мини-урока)](0.%20theory-step-by-step/README.md)** — сравнение `INNER JOIN` и `LEFT JOIN` на примере 3 кружков и 3 записей участников.

---
## 1. Зачем нужен `JOIN`

В таблице `bookings` записано только `roomId = 1`, но нет названия комнаты и её фото — они лежат в таблице `rooms`.

Чтобы на странице **«Мои бронирования»** показать пользователю карточку (название комнаты, картинку, дату, часы и сумму), мы «склеиваем» две таблицы по условию `b.roomId = r.id`.

---

## 2. `INNER JOIN` — объединяем `bookings` и `rooms`

```sql
SELECT
  b.id,
  DATE_FORMAT(b.bookingDate, '%Y-%m-%d') AS bookingDate,
  b.hours,
  b.totalPrice,
  r.name,
  r.image
FROM bookings b
INNER JOIN rooms r ON b.roomId = r.id
WHERE b.userId = 1
ORDER BY b.createdAt DESC;
```

- `bookings b` и `rooms r` — короткие имена (псевдонимы), чтобы писать `b.id` вместо `bookings.id`.
- `DATE_FORMAT(b.bookingDate, '%Y-%m-%d')` — отдаёт дату аккуратной строкой `2026-12-25` (без лишнего времени и часового пояса).
- **Именно этот запрос работает в нашем бэкенде** на маршруте `GET /api/bookings/my`.

---

## 3. Объединение 3 таблиц (`bookings` + `users` + `rooms`) и `M:N` с оснащением

Можно приклеить сразу и клиента (`users`), и комнату (`rooms`):

```sql
SELECT
  b.id,
  u.fullName,
  r.name AS roomName,
  DATE_FORMAT(b.bookingDate, '%Y-%m-%d') AS bookingDate,
  b.hours,
  b.totalPrice
FROM bookings b
INNER JOIN users u ON b.userId = u.id
INNER JOIN rooms r ON b.roomId = r.id;
```

А для маршрута **`GET /api/rooms`** бэкенд соединяет `rooms` → `room_equipment` → `equipment` и склеивает список удобств каждой комнаты в строку через **`GROUP_CONCAT`**:

```sql
SELECT
  r.id,
  r.name,
  r.price,
  r.capacity,
  r.area,
  COALESCE(GROUP_CONCAT(e.name ORDER BY e.name SEPARATOR ', '), '') AS equipment
FROM rooms r
LEFT JOIN room_equipment re ON re.roomId = r.id
LEFT JOIN equipment e ON e.id = re.equipmentId
GROUP BY r.id
ORDER BY r.id ASC;
```

---

## 4. `LEFT JOIN` — все комнаты, даже без заявок

Если нужно увидеть **все 6 комнат**, включая те, которые ещё никто не бронировал, используем `LEFT JOIN`:

```sql
SELECT
  r.id,
  r.name,
  COUNT(b.id) AS bookingsCount
FROM rooms r
LEFT JOIN bookings b ON r.id = b.roomId
GROUP BY r.id, r.name
ORDER BY r.id ASC;
```

Откройте [`1. practice-smart-office/sql/joins.sql`](./1.%20practice-smart-office/sql/joins.sql) и выполните запросы по очереди.

---

## Обратная связь

Сравниваем `INNER JOIN` и `LEFT JOIN`: почему `LEFT JOIN rooms` выводит все 6 комнат (включая комнаты 5 и 6 с `0` заявок), и как `GROUP_CONCAT` собирает оснащение из `room_equipment` и `equipment`. На следующих двух вебинарах (10 и 11) мы целиком посвятим время подключению нашей базы к серверу, настройке клиентской части сайта и полному тестированию.
