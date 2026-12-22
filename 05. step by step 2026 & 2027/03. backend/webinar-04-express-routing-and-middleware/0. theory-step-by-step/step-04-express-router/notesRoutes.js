// express — веб-фреймворк; нужен здесь, чтобы создать отдельный мини-роутер
const express = require('express');
// express.Router() — встроенная функция Express для выноса группы маршрутов в отдельный файл
const router = express.Router();

const notes = [
  { id: 1, text: 'Заметка из отдельного файла роутера' }
];

// Префикс /api/notes задаётся в server.js, поэтому здесь '/' превращается в GET /api/notes
router.get('/', function (req, res) {
  return res.json(notes);
});

// Экспортируем роутер, чтобы подключить его в server.js через require('./notesRoutes')
module.exports = router;
