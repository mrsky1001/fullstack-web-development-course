// Шаг 3: Перехват ошибок через try / catch
// Запуск: node main.js

function brokenDatabaseCall() {
  return new Promise(function (resolve, reject) {
    reject(new Error('Служба MySQL не запущена (ECONNREFUSED)'));
  });
}

async function handleRequest() {
  try {
    const data = await brokenDatabaseCall();
    console.log('Данные:', data);
  } catch (err) {
    console.log('Ошибка аккуратно перехвачена, программа НЕ упала!');
    console.log('Текст ошибки:', err.message);
  }

  console.log('Сервер продолжает спокойно работать дальше.');
}

handleRequest();
