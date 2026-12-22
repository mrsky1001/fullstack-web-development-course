// Шаг 2: Счётчик посещений страницы одного пользователя на сессиях
// Запуск: node server.js → откройте http://localhost:4032 и нажимайте F5

// express — веб-фреймворк для создания сервера
const express = require('express');
// express-session — библиотека для хранения серверных сессий (req.session) и выдачи cookie connect.sid
const session = require('express-session');

const app = express();

// Подключаем middleware сессий — после этого у каждого запроса появляется объект req.session
app.use(session({
  secret: 'demo-secret-key',  // Секретная строка для криптографической подписи cookie
  resave: false,              // Не перезаписывать сессию, если данные в ней не менялись
  saveUninitialized: false,   // Не создавать пустую сессию для гостей, пока в неё ничего не записали
  cookie: {
    httpOnly: true,           // Защита от XSS: браузерный JS не сможет прочитать cookie через document.cookie
    maxAge: 1000 * 60 * 60    // Срок жизни cookie — 1 час (в миллисекундах)
  }
}));

// Главная страница: считаем, сколько раз именно этот браузер открыл её
app.get('/', function (req, res) {
  // 1. Если пользователь зашёл впервые — ставим счётчик 1, иначе увеличиваем на 1
  if (!req.session.views) {
    req.session.views = 1;
  } else {
    req.session.views += 1;
  }

  // 2. Формируем объект ответа с подсказкой и текущим числом просмотров
  const counterResponse = {
    message: 'Обновите страницу (F5), чтобы увеличить счётчик',
    yourViews: req.session.views
  };

  // 3. Отправляем готовый объект ответа браузеру
  return res.json(counterResponse);
});

app.listen(4032, function () {
  console.log('Откройте в браузере: http://localhost:4032');
});
