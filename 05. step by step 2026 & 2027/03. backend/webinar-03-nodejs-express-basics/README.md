# Вебинар 3. Основы Node.js и фреймворка Express

## План занятия

- Node.js как основа для backend-части веб-приложения.
- Установка Node.js и проверка `node -v` / `npm -v`.
- Создание простого сервера с помощью Express (`server.js`) и раздача папки `frontend/`.
- Настройка утилиты `nodemon` для автоматического перезапуска.
- Обратная связь.

---

> **Дополнительные мини-уроки по азам:**
> **[Пошаговый разбор азов модулей и Express (4 мини-урока)](0.%20theory-step-by-step/README.md)** — как работают `require` и `module.exports`, зачем нужен `package.json`, первый маршрут Express и `express.static`.

---
## 1. Установка Node.js

1. Скачайте **Node.js LTS** (рекомендуемая стабильная версия) с официального сайта [nodejs.org](https://nodejs.org/).
2. Установите с параметрами по умолчанию.
3. Откройте терминал (в VS Code: `` Ctrl + ` ``) и проверьте версии:
   ```bash
   node -v
   npm -v
   ```

---

## 2. Инициализация проекта и `nodemon`

Чтобы создать проект с нуля в папке `backend/`:
```bash
npm init -y
npm install express
npm install --save-dev nodemon
```

В [`1. practice-smart-office/backend/package.json`](./1.%20practice-smart-office/backend/package.json) прописаны две команды запуска:
- `npm start` — обычный запуск (`node server.js`);
- `npm run dev` — режим разработки (`nodemon server.js`), который сам перезапускает сервер каждый раз, когда вы сохраняете файл!

---

## 3. Что делает наш первый `backend/server.js`

Посмотрите код [`1. practice-smart-office/backend/server.js`](./1.%20practice-smart-office/backend/server.js):
1. Подключает `express` и встроенный модуль `path`.
2. Раздаёт наш готовый сайт «СмартОфис» из соседней папки `../frontend` строкой:
   ```javascript
   app.use(express.static(path.join(__dirname, '..', 'frontend')));
   ```
3. Добавляет первый API-маршрут `GET /api/health`, который возвращает JSON о состоянии сервера.
4. Запускает прослушивание порта `3000`.

> На этом шаге сам фронтенд ещё работает на старых клиентских файлах (`data.js` и `localStorage`) — теперь он просто открывается через веб-сервер `http://localhost:3000`, а не как локальный файл `file:///`.

---

## 4. Как запустить и проверить

```bash
cd "1. practice-smart-office/backend"
npm install
npm run dev
```

Откройте в браузере:
- `http://localhost:3000` — главная страница портала «СмартОфис»;
- `http://localhost:3000/api/health` — ответ сервера в формате JSON:
  ```json
  { "status": "ok", "message": "Сервер СмартОфис работает (Вебинар 3)" }
  ```

Попробуйте изменить текст `message` в `backend/server.js` и сохранить файл (`Ctrl + S`) — `nodemon` автоматически перезапустит сервер без повторного ввода команды!

---

## Обратная связь

Проверяем, что у всех установился Node.js, запустился `nodemon` и открылись обе ссылки (`/` и `/api/health`).
