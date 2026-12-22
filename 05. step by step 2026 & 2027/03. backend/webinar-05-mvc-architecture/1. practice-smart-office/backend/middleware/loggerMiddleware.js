// СмартОфис — Вебинар 5: Middleware для логирования запросов
// Срабатывает на каждый запрос до передачи управления в маршруты и контроллеры
function loggerMiddleware(req, res, next) {
  // 1. Получаем текущее время и собираем строку лога для терминала
  const time = new Date().toLocaleTimeString('ru-RU');
  const logMessage = '[' + time + '] ' + req.method + ' ' + req.url;
  console.log(logMessage);

  // 2. Обязательно вызываем next(), иначе запрос зависнет без ответа
  next();
}

module.exports = loggerMiddleware;
