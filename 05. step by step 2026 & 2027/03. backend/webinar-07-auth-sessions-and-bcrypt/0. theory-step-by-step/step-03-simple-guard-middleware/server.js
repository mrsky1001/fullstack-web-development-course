// Шаг 3: Наглядная модель входа, защиты маршрута и выхода
// Запуск: node server.js → проверьте /secret, /quick-login и /quick-logout

// express — веб-фреймворк для создания HTTP-сервера и маршрутов
const express = require('express');
// express-session — библиотека для хранения данных вошедшего пользователя в req.session
const session = require('express-session');

const app = express();

// Настраиваем серверные сессии и cookie connect.sid
app.use(session({
  secret: 'guard-demo-secret', // Секретный ключ подписи cookie
  resave: false,               // Не пересохранять сессию без изменений
  saveUninitialized: false,    // Не создавать пустую сессию гостям
  cookie: { httpOnly: true }   // Запретить доступ к cookie из клиентского JS
}));

// Middleware проверки авторизации (та же логика используется в backend/middleware/authMiddleware.js)
function authMiddleware(req, res, next) {
  // Проверяем, есть ли в сессии сохранённый userId
  if (req.session && req.session.userId) {
    next(); // Пользователь вошёл — пропускаем к обработчику маршрута
  } else {
    const unauthorizedResponse = { error: 'Доступ закрыт! Сначала откройте /quick-login' };
    res.status(401).json(unauthorizedResponse);
  }
}

// Маршрут для быстрого тестового входа: записываем данные пользователя в сессию
app.get('/quick-login', function (req, res) {
  req.session.userId = 7;
  req.session.userName = 'Иван Петров';

  const loginResponse = { message: 'Вы вошли! Теперь откройте /secret' };
  return res.json(loginResponse);
});

// Закрытый маршрут: сначала сработает authMiddleware, и только потом эта функция
app.get('/secret', authMiddleware, function (req, res) {
  const secretResponse = {
    secretData: 'Секретный кабинет открыт!',
    userId: req.session.userId,
    userName: req.session.userName
  };
  return res.json(secretResponse);
});

// Маршрут выхода: удаляем сессию на сервере и очищаем cookie в браузере
app.get('/quick-logout', function (req, res) {
  // req.session.destroy(...) удаляет сессию на сервере, res.clearCookie(...) удаляет cookie в браузере
  req.session.destroy(function () {
    res.clearCookie('connect.sid');
    const logoutResponse = { message: 'Вы вышли. Маршрут /secret снова закрыт.' };
    return res.json(logoutResponse);
  });
});

app.listen(4033, function () {
  console.log('1) Проверьте защиту: http://localhost:4033/secret');
  console.log('2) Войдите:          http://localhost:4033/quick-login');
  console.log('3) Выйдите:          http://localhost:4033/quick-logout');
});
