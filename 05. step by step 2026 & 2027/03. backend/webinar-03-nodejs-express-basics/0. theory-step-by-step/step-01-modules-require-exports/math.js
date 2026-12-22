// Модуль math.js — набор простых математических функций (подключается в main.js)

// 1. Функция сложения двух чисел
function add(a, b) {
  return a + b;
}

// 2. Функция умножения двух чисел
function multiply(a, b) {
  return a * b;
}

// 3. Собираем объект с функциями и открываем его для других файлов через module.exports
const mathModule = {
  add: add,
  multiply: multiply
};

module.exports = mathModule;
