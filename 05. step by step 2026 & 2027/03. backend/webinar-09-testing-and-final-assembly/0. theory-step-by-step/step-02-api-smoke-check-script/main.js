// Шаг 2: Автоматическая проверка запущенного сервера на порту 3000
// Сначала запустите основной сервер (npm run dev), затем в другом окне: node main.js

// http — встроенный модуль Node.js; здесь используем его как HTTP-клиент (метод http.get)
const http = require('http');

// СВЯЗЬ С БЭКЕНДОМ: проверяет маршруты, настроенные в ../../1. practice-smart-office/backend/server.js и ../../1. practice-smart-office/backend/routes/*.js
function checkEndpoint(urlPath, expectedStatus) {
  // http.get(адрес, колбэк) — встроенная функция модуля http: отправляет GET-запрос и передаёт ответ в res
  http.get('http://localhost:3000' + urlPath, function (res) {
    let statusLabel = 'ОШИБКА';
    if (res.statusCode === expectedStatus) {
      statusLabel = 'ОК';
    }
    console.log('[' + statusLabel + '] GET ' + urlPath + ' -> статус ' + res.statusCode + ' (ожидался ' + expectedStatus + ')');
  }).on('error', function () {
    console.log('[НЕ ЗАПУЩЕН] Сервер на http://localhost:3000 сейчас не запущен.');
  });
}

checkEndpoint('/index.html', 200);
checkEndpoint('/api/health', 200);
checkEndpoint('/api/auth/check', 200);
checkEndpoint('/api/bookings/my', 401);
