// Шаг 4: Как клиентский код читает поля строки, пришедшей из MySQL
// Запуск: node main.js

// Пример объекта комнаты, как его возвращает MySQL через GET /api/rooms
const roomFromMysql = {
  id: 1,
  name: 'Мини-офис Focus',
  price: '450.00',
  equipment: 'Wi-Fi 500 Мбит/с, 4K Монитор, Эргономичное кресло'
};

// 1. Умножаем цену из базы на количество часов (JavaScript сам умеет умножать строку с числом '450.00' * 3)
const totalPrice = roomFromMysql.price * 3;
console.log('Комната:', roomFromMysql.name);
console.log('Цена за 3 часа:', totalPrice, 'руб.');

// 2. Разбиваем строку удобств через ', ' (запятую с пробелом) в обычный массив, чтобы собрать список <li>
const parts = roomFromMysql.equipment.split(', ');
let htmlList = '';

parts.forEach(function (item) {
  if (item !== '') {
    htmlList += '<li>' + item + '</li> ';
  }
});

// 3. Выводим получившийся HTML-код списка
console.log('Готовый HTML списка удобств:', htmlList);
