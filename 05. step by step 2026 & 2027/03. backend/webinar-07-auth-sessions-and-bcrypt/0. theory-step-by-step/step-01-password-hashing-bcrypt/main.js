// Шаг 1: Две главные функции bcryptjs — hash() и compare()
// Запуск: node main.js (после npm install в папке 0. theory-step-by-step)

// bcryptjs — библиотека для необратимого хеширования паролей и их проверки при входе
// (открытый пароль никогда не хранится в базе данных)
const bcrypt = require('bcryptjs');

async function demoBcrypt() {
  const plainPassword = 'mySecretPassword';

  // 1. При регистрации: bcrypt.hash(пароль, сложностьСоли) создаёт криптографический хеш (10 раундов)
  const hashInDatabase = await bcrypt.hash(plainPassword, 10);
  console.log('Исходный пароль:', plainPassword);
  console.log('Что сохраняем в БД:', hashInDatabase);

  // 2. При входе: bcrypt.compare(введённыйПароль, хешИзБд) возвращает true или false
  const wrongCheck = await bcrypt.compare('111111', hashInDatabase);
  const rightCheck = await bcrypt.compare('mySecretPassword', hashInDatabase);

  console.log('Проверка неверного пароля (111111):', wrongCheck);
  console.log('Проверка верного пароля:', rightCheck);
}

demoBcrypt();
