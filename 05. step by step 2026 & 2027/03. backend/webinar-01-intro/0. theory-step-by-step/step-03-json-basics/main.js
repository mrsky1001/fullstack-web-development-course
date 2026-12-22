// Шаг 3: Упаковка и распаковка данных в формат JSON
// Команда запуска: node main.js

const book = {
  id: 1,
  title: 'Гарри Поттер',
  pages: 432,
  inStock: true
};

// 1. Превращаем объект в текстовую строку JSON (так сервер отправляет ответ)
const jsonText = JSON.stringify(book);
console.log('Строка JSON для отправки по сети:');
console.log(jsonText);

// 2. Превращаем строку JSON обратно в объект (так клиент читает ответ)
const parsedBook = JSON.parse(jsonText);
console.log('Прочитали название из объекта:', parsedBook.title);
console.log('Количество страниц:', parsedBook.pages);
