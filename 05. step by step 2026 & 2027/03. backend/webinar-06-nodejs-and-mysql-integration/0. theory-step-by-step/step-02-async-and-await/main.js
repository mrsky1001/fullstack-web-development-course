// Шаг 2: Читаем асинхронный ответ сверху вниз с помощью async / await
// Запуск: node main.js

// 1. Функция имитирует загрузку одного пользователя из базы данных с задержкой 400 мс
function loadUserFromDb() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      const userFromDb = { id: 1, name: 'Мария' };
      resolve(userFromDb);
    }, 400);
  });
}

// 2. Внутри async-функции можно писать await, чтобы спокойно дождаться ответа от базы
async function runExample() {
  console.log('Запрашиваем пользователя из БД...');

  // await дождётся окончания таймера и положит в user готовый объект
  const user = await loadUserFromDb();

  // После await работаем с полученным объектом как с обычной переменной
  console.log('Готово! Имя пользователя:', user.name);
}

// 3. Запускаем нашу асинхронную функцию
runExample();
