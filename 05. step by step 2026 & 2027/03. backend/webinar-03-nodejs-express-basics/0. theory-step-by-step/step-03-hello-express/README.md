# Шаг 3. Минимальный сервер на фреймворке Express

**Файл с кодом:** `server.js`

---

## Зачем нужен Express, если в Node.js уже есть модуль `http`

На Вебинаре 2 мы писали сервер на встроенном модуле `http` и для каждого маршрута вручную:
- проверяли `if (req.url === '...')`;
- прописывали заголовок `Content-Type: application/json; charset=utf-8`;
- вызывали `JSON.stringify(...)`.

Когда в проекте появляется 10–15 маршрутов, такой код становится громоздким. **Express** — это популярная библиотека (веб-фреймворк) для Node.js, которая берёт всю однообразную техническую работу на себя. Код становится коротким и читаемым.

---

## Разбор кода (`server.js`)

Весь сервер на Express занимает всего несколько понятных шагов:

1. **Подключаем Express и создаём приложение:**
   ```javascript
   const express = require('express');
   const app = express();
   ```
   Объект `app` — это наш будущий сервер, в который мы добавляем маршруты.

2. **Описываем маршрут `GET /hello`:**
   ```javascript
   app.get('/hello', function (req, res) {
     const greetingResponse = {
       greeting: 'Привет из Express!',
       easy: true
     };
     return res.json(greetingResponse);
   });
   ```
   - `app.get('/hello', ...)` говорит серверу: «когда браузер запросит адрес `/hello`, выполни эту функцию»;
   - мы заранее формируем объект ответа в константе `greetingResponse`, чтобы сразу было видно, что отправится клиенту;
   - `res.json(greetingResponse)` делает сразу три дела: выставляет заголовок `application/json`, переводит объект в JSON-текст и отправляет ответ со статусом `200`.

3. **Запускаем сервер на порту 4003:**
   ```javascript
   app.listen(4003, function () {
     console.log('Сервер запущен: http://localhost:4003/hello');
   });
   ```

---

## Как запустить и проверить

1. Убедитесь, что в родительской папке `0. theory-step-by-step` выполнена команда `npm install`.
2. В папке `step-03-hello-express` запустите:
   ```bash
   node server.js
   ```
3. Откройте в браузере `http://localhost:4003/hello` — вы увидите JSON-ответ `{"greeting":"Привет из Express!","easy":true}`.
4. Попробуйте открыть несуществующий путь `http://localhost:4003/other` — Express сам вернёт статус `404` (`Cannot GET /other`), не падая с ошибкой.
5. Остановите сервер нажатием **`Ctrl + C`**.
