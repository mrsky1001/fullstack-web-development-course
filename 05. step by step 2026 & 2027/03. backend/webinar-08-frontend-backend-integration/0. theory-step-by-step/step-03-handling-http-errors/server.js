// Шаг 3: Возврат статуса 401 и обработка ошибки на клиенте
// express — веб-фреймворк для создания сервера
const express = require('express');
// path — встроенный модуль Node.js для склейки пути к папке public/
const path = require('path');

const app = express();
// app.use(express.static(...)) — раздаёт public/index.html по адресу http://localhost:4043
app.use(express.static(path.join(__dirname, 'public')));

// СВЯЗЬ С ФРОНТЕНДОМ: этот маршрут вызывается в public/index.html, чтобы показать реакцию клиента на код 401
app.get('/api/protected-demo', function (req, res) {
  // Формируем объект ошибки авторизации и отправляем со статусом 401
  const unauthorizedResponse = { error: 'Сначала выполните вход в аккаунт' };
  return res.status(401).json(unauthorizedResponse);
});

app.listen(4043, function () {
  console.log('Откройте: http://localhost:4043');
});
