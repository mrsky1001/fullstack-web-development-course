// Шаг 3 (Controller — Контроллер): здесь лежит вся логика обработки запросов о книгах
// Подключается в файле маршрутов booksRoutes.js

// Подключаем массив книг из файла данных (Model)
const books = require('./booksData');

// GET /api/books — отправить весь список книг
exports.getAll = function (req, res) {
  // Возвращаем массив всех книг в формате JSON
  return res.json(books);
};

// GET /api/books/:id — найти и отправить одну книгу по её номеру из адреса URL
exports.getById = function (req, res) {
  // 1. Забираем номер книги из адреса URL (например, из /api/books/2 получим '2')
  const bookId = req.params.id;

  // 2. Перебираем массив books и ищем книгу с нужным id
  // Используем ==, потому что из URL приходит строка '2', а в массиве id — число 2
  let foundBook = null;
  books.forEach(function (book) {
    if (book.id == bookId) {
      foundBook = book;
    }
  });

  // 3. Если книга не нашлась — формируем объект ошибки и возвращаем статус 404 (Не найдено)
  if (!foundBook) {
    const notFoundResponse = { error: 'Книга не найдена' };
    return res.status(404).json(notFoundResponse);
  }

  // 4. Отправляем найденную книгу клиенту в формате JSON
  return res.json(foundBook);
};
