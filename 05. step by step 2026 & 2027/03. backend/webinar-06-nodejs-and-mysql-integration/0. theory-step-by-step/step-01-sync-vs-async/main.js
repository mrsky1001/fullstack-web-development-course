// Шаг 1: Имитация запроса к базе данных с задержкой 500 мс
// Запуск: node main.js

// 1. Функция имитирует медленный запрос к БД и возвращает Promise («обещание» вернуть результат позже)
function fakeDatabaseRequest() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      const roomsFromDb = ['Комната 1', 'Комната 2'];
      resolve(roomsFromDb);
    }, 500);
  });
}

// 2. Запускаем запрос — Node.js не ждёт ответа и сразу идёт к следующей строке
console.log('1. Отправляем запрос...');
const promise = fakeDatabaseRequest();
console.log('2. Пока база думает, в переменной лежит:', promise);

// 3. Когда база ответит, сработает функция внутри .then(...) и покажет настоящие данные
promise.then(function (data) {
  console.log('3. Через полсекунды пришёл настоящий ответ:', data);
});
