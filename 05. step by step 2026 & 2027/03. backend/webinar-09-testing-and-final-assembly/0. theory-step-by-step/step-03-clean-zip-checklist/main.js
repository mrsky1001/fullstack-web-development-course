// Шаг 3: Самопроверка структуры итогового проекта перед сдачей
// Запуск: node main.js

// fs (File System) — встроенный модуль Node.js для работы с файлами и папками на диске
const fs = require('fs');
// path — встроенный модуль Node.js для безопасной склейки путей под любую ОС (Windows / Linux / macOS)
const path = require('path');

// __dirname — путь к текущей папке скрипта; поднимаемся на два уровня вверх (.., ..) к папке вебинара и заходим в 1. practice-smart-office
const projectRoot = path.join(__dirname, '..', '..', '1. practice-smart-office');

const requiredFiles = [
  'database/schema.sql',
  'database/seed.sql',
  'backend/package.json',
  'backend/server.js',
  'backend/config/db.js',
  'backend/middleware/authMiddleware.js',
  'frontend/index.html',
  'frontend/pages/catalog.html',
  'frontend/pages/booking.html',
  'frontend/pages/my-bookings.html',
  'frontend/pages/login.html',
  'frontend/pages/register.html'
];

console.log('Проверяем обязательные файлы проекта:');
requiredFiles.forEach(function (relPath) {
  const fullPath = path.join(projectRoot, relPath);
  // fs.existsSync(путь) — встроенная функция модуля fs: возвращает true, если файл или папка есть на диске
  const exists = fs.existsSync(fullPath);
  let mark = '[ЕСТЬ] ';
  if (!exists) {
    mark = '[НЕТ!] ';
  }
  console.log(mark + relPath);
});

const nodeModulesPath = path.join(projectRoot, 'backend', 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  console.log('---');
  console.log('НАПОМИНАНИЕ: папка backend/node_modules сейчас существует.');
  console.log('Не включайте её в итоговый ZIP-архив, чтобы архив весил меньше 10 МБ!');
}
