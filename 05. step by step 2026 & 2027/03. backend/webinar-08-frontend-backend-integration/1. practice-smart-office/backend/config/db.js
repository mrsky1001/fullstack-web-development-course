// СмартОфис — Подключение к MySQL (config/db.js)
// СВЯЗЬ С БД: подключается к базе smartoffice, созданной скриптами database/schema.sql и database/seed.sql

// mysql2 — библиотека-драйвер для подключения Node.js к серверу MySQL и выполнения SQL-запросов
const mysql = require('mysql2');

// mysql.createPool(...) — создаёт пул (набор готовых подключений) к MySQL, чтобы не открывать соединение заново на каждый запрос.
// Если на вашем компьютере другой пароль root — поменяйте password ниже.
const pool = mysql.createPool({
  host: 'localhost',        // Адрес сервера MySQL (локальный компьютер)
  user: 'root',             // Имя пользователя MySQL
  password: 'admin',        // Пароль пользователя root
  database: 'smartoffice',  // Имя базы данных из database/schema.sql
  charset: 'utf8mb4',       // Кодировка для корректной кириллицы
  waitForConnections: true, // Если все подключения заняты — ждать в очереди, а не падать с ошибкой
  connectionLimit: 10       // Максимум 10 одновременных подключений в пуле
});

// Проверяем подключение при старте сервера и выводим понятные подсказки при частых ошибках
pool.getConnection(function (err, connection) {
  if (err) {
    console.error('Ошибка подключения к MySQL:', err.code, '-', err.message);
    if (err.code === 'ECONNREFUSED') {
      console.error('Подсказка: запустите службу MySQL Server (services.msc -> MySQL80).');
    } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('Подсказка: проверьте user и password в файле backend/config/db.js.');
    } else if (err.code === 'ER_BAD_DB_ERROR') {
      console.error('Подсказка: выполните database/schema.sql и database/seed.sql в MySQL Workbench.');
    }
    return;
  }

  console.log('MySQL подключена успешно (база данных: smartoffice)');
  // connection.release() — возвращает проверенное соединение обратно в пул
  connection.release();
});

// pool.promise() — включает версию пула с промисами, чтобы в контроллерах писать удобный await db.query(...)
module.exports = pool.promise();
