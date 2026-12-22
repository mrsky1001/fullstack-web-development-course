// СмартОфис — Вебинар 3: Первый сервер на Node.js и Express
// Раздаёт статический фронтенд и отвечает на GET /api/health

// express — библиотека (веб-фреймворк из node_modules) для создания сервера, маршрутов и middleware
const express = require('express');
// path — встроенный модуль Node.js для безопасной склейки путей к файлам в любой ОС (Windows \ и Linux /)
const path = require('path');

// express() — создаёт главный объект веб-приложения, через который мы настраиваем сервер
const app = express();

// process.env.PORT — переменная окружения, которую может задать ОС или хостинг при запуске сервера.
// Запись «|| 3000» означает: если переменная PORT не задана (обычная локальная разработка), берём порт 3000.
const PORT = process.env.PORT || 3000;

// __dirname — абсолютный путь к текущей папке (backend/). path.join поднимается на уровень вверх (..) в папку frontend/.
const frontendPath = path.join(__dirname, '..', 'frontend');

// app.use(express.static(frontendPath)) — встроенный middleware Express для раздачи готовых файлов сайта:
// браузер сможет открывать HTML, CSS, JS и картинки прямо по адресу http://localhost:3000/...
// без создания отдельного маршрута на каждый файл.
// СВЯЗЬ С ФРОНТЕНДОМ: открывает frontend/index.html и все страницы из frontend/pages/*.html по HTTP.
app.use(express.static(frontendPath));

// Первый тестовый API-маршрут проверки работы сервера (GET /api/health)
// app.get(путь, обработчик) принимает входящий запрос req и отправляет ответ через res.json(...)
app.get('/api/health', function (req, res) {
  // Формируем объект ответа с результатом проверки сервера
  const healthResponse = {
    status: 'ok',
    message: 'Сервер СмартОфис работает (Вебинар 3)'
  };
  return res.json(healthResponse);
});

// app.listen(PORT, колбэк) — запускает сервер и начинает слушать входящие HTTP-запросы на выбранном порту
app.listen(PORT, function () {
  console.log('Сервер СмартОфис (Вебинар 3) запущен: http://localhost:' + PORT);
});
