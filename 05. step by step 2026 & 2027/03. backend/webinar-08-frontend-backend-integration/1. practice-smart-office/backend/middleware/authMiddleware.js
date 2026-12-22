// СмартОфис — Middleware проверки авторизации (backend/middleware/authMiddleware.js)
// Пропускает запрос дальше только если пользователь вошёл в систему (в req.session есть userId)
// СВЯЗЬ С РОУТАМИ: подключается ко всем маршрутам в backend/routes/bookingRoutes.js
// СВЯЗЬ С ФРОНТЕНДОМ: при получении статуса 401 клиент в frontend/js/booking.js и frontend/js/my-bookings.js
// перенаправляет пользователя на страницу входа frontend/pages/login.html
function authMiddleware(req, res, next) {
  // Проверяем, есть ли активная сессия и сохранённый в ней userId
  if (req.session && req.session.userId) {
    // next() — встроенная функция Express: передаёт управление дальше (в контроллер маршрута)
    next();
  } else {
    // Статус 401 Unauthorized — доступ запрещён без авторизации
    const unauthorizedResponse = { error: 'Необходимо авторизоваться' };
    res.status(401).json(unauthorizedResponse);
  }
}

module.exports = authMiddleware;
