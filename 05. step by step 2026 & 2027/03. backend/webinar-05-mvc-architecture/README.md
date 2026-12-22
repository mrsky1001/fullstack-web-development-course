# Вебинар 5. Концепция MVC в веб-разработке

## План занятия

- Что такое Model-View-Controller (MVC)?
- Разделение ответственности в проекте «СмартОфис».
- Создание контроллеров (`roomController.js`, `bookingController.js`).
- Облегчение маршрутов (`routes/`) и подготовка к подключению MySQL.
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор азов MVC (3 мини-урока)](0.%20theory-step-by-step/README.md)** — пошаговое разделение одного файла с книгами на данные, контроллер и роутер.

---
## 1. Что такое MVC

**MVC (Model — View — Controller)** — это способ разложить код по понятным полочкам, чтобы каждый файл отвечал ровно за одну задачу:

| Слой MVC | Роль | Как выглядит в «СмартОфис» |
|---|---|---|
| **View (Представление)** | То, что видит пользователь в браузере | Папка `frontend/` (HTML, CSS, клиентский JS) |
| **Routes (Маршрутизатор)** | Принимает URL и направляет в нужный контроллер | Папка `backend/routes/` (`roomRoutes.js`, `bookingRoutes.js`) |
| **Controller (Контроллер)** | Проверяет данные, считает сумму, формирует JSON-ответ | Папка `backend/controllers/` (`roomController.js`, `bookingController.js`) |
| **Model (Модель / Данные)** | Хранение и структура данных | Сегодня — `data/mockData.js`, а с Вебинара 6 — таблицы MySQL `smartoffice` |

```text
Браузер (View)
   ↓  HTTP-запрос
routes/roomRoutes.js          ← «Пришёл GET /api/rooms/1 -> вызываю roomController.getById»
   ↓
controllers/roomController.js ← «Проверяю ID, запрашиваю данные, возвращаю JSON»
   ↓
Данные (Model: mockData -> на Вебинаре 6 станет MySQL!)
```

---

## 2. Как распределены файлы проекта

 работа API не меняется, но каждый файл отвечает за свою задачу:
- В [`1. practice-smart-office/backend/routes/roomRoutes.js`](./1.%20practice-smart-office/backend/routes/roomRoutes.js) и [`1. practice-smart-office/backend/routes/bookingRoutes.js`](./1.%20practice-smart-office/backend/routes/bookingRoutes.js) (по 15–20 строк) указаны только адреса URL и ссылки на функции контроллеров.
- Вся проверка данных, поиск комнат и расчёт суммы находятся в [`1. practice-smart-office/backend/controllers/roomController.js`](./1.%20practice-smart-office/backend/controllers/roomController.js) и [`1. practice-smart-office/backend/controllers/bookingController.js`](./1.%20practice-smart-office/backend/controllers/bookingController.js).

> **Зачем делить код до подключения MySQL?** На Вебинаре 6 файлы `server.js` и `routes/` остаются без правок — внутри контроллеров вместо чтения из `mockData` добавляются SQL-запросы к базе данных.

---

## 3. Как запустить и проверить

```bash
cd "1. practice-smart-office/backend"
npm install
npm run dev
```

Проверьте те же маршруты, что и на Вебинаре 4:
- `GET http://localhost:3000/api/rooms`
- `GET http://localhost:3000/api/rooms/1`
- `GET http://localhost:3000/api/bookings`
- `POST http://localhost:3000/api/bookings`
- `DELETE http://localhost:3000/api/bookings/1`

---

## Обратная связь

Закрепляем: почему смешивать URL-маршруты и бизнес-логику в одном файле неудобно, и какую роль в MVC играет каждый из 3 слоёв.
