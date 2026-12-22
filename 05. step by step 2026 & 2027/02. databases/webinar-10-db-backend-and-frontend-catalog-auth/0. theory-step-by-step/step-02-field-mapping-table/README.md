# Шаг 2. Соответствие полей: `data.js` → таблица MySQL `rooms`

В первом семестре карточки рисовались из клиентского массива `OFFICE_ROOMS`. При переходе на MySQL сервер возвращает названия столбцов таблицы `rooms`:

| Поле в `OFFICE_ROOMS` (`data.js`) | Поле из MySQL (`GET /api/rooms`) | Как читать в клиентском JS |
|---|---|---|
| `id: 'focus-1'` (строка) | `id: 1` (число `INT`) | `room.id` (`?id=1`) |
| `room.title` | `room.name` | `room.name` |
| `room.pricePerHour` (`450`) | `room.price` (`"450.00"`) | `Number(room.price)` |
| `room.capacity` (`'до 15 человек'`) | `room.capacity` (`15`, `INT`) | `'до ' + room.capacity + ' чел.'` |
| `room.area` (`'45 м²'`) | `room.area` (`"45.00"`, `DECIMAL`) | `Number(room.area) + ' м²'` |
| `room.equipment` (массив `['Wi-Fi', ...]`) | `room.equipment` (собирается из `room_equipment` + `equipment` через `GROUP_CONCAT`) | `String(room.equipment).split(',')` |
| `room.image` (`'../img/room-1.jpg'`) | `room.image` (`'img/room-1.jpg'`) | `'/' + room.image` |
| `room.isPopular` (`true`/`false`) | `room.isPopular` (`1`/`0`) | `room.isPopular === 1` |

Эти названия используются в `frontend/js/catalog.js`, `filters.js` и `booking.js`.
