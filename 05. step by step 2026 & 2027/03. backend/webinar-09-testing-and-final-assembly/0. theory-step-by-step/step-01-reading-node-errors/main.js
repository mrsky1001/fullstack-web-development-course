// Шаг 1: Справочник самых частых кодов ошибок на защите проекта
// Запуск: node main.js

// 1. Массив самых частых ошибок сервера и MySQL с понятной расшифровкой
const commonErrors = [
  {
    code: 'MODULE_NOT_FOUND',
    meaning: 'Не установлена библиотека или неверный путь в require()',
    fix: 'Выполните npm install в папке backend/'
  },
  {
    code: 'EADDRINUSE',
    meaning: 'Порт 3000 уже занят другим запущенным сервером',
    fix: 'Закройте старый терминал или нажмите в нём Ctrl + C'
  },
  {
    code: 'ECONNREFUSED',
    meaning: 'Сервер MySQL выключен и не принимает подключение на порту 3306',
    fix: 'Откройте services.msc и запустите службу MySQL80'
  },
  {
    code: 'ER_ACCESS_DENIED_ERROR',
    meaning: 'Не подошёл логин или пароль от MySQL',
    fix: 'Проверьте поле password в файле backend/config/db.js'
  }
];

// 2. Перебираем справочник и красиво печатаем каждую ошибку в терминал
commonErrors.forEach(function (item) {
  console.log('Код:', item.code);
  console.log('  Причина:', item.meaning);
  console.log('  Решение:', item.fix);
  console.log('--------------------------------------------------');
});
