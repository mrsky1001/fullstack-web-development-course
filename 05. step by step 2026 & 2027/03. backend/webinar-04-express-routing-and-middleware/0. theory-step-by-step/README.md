# Шаг за шагом: Вебинар 4 — Азы параметров маршрута, `req.body`, Middleware и `Router`

## О чём этот раздел?

Разбираем четыре главных механизма Express на небольшом сервере **«Список заметок»** (всего 2–3 заметки в массиве):
1. Как прочитать номер из адреса `/notes/2` (`req.params.id`).
2. Как принять JSON из `POST`-запроса (`express.json()` и `req.body`).
3. Как работает промежуточная функция `middleware` и зачем вызывать `next()`.
4. Как вынести маршруты в отдельный файл через `express.Router()`.

> Перед запуском один раз выполните `npm install` в папке `0. theory-step-by-step/`.

---

## Маршрут обучения

| Шаг | Тема | Что узнаем |
|-----|------|------------|
| [step-01](step-01-route-params-and-query/) | `req.params` и `req.query` | Чтение `:id` из пути `/notes/:id` и `?tag=...` из строки запроса |
| [step-02](step-02-post-and-req-body/) | `POST` и `req.body` | Подключение `app.use(express.json())` и добавление новой заметки |
| [step-03](step-03-how-middleware-works/) | Цепочка `Middleware` и `next()` | Пишем простой счётчик и логгер входящих запросов |
| [step-04](step-04-express-router/) | `express.Router()` | Выносим маршруты `/api/notes` в отдельный файл `notesRoutes.js` |
