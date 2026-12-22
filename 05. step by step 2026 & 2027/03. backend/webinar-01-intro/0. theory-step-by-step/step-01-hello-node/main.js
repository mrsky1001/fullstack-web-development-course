// Шаг 1: Запуск обычного JavaScript-файла через Node.js
// Команда запуска в терминале: node main.js

// 1. Задаём исходные данные в константах
const studentName = 'Алексей';
const lessonsDone = 3;
const lessonsTotal = 9;

// 2. Объявляем простую функцию, которая считает, сколько занятий осталось пройти
function calcRemaining(total, done) {
  return total - done;
}

// 3. Вызываем функцию и сохраняем результат в отдельную константу
const remaining = calcRemaining(lessonsTotal, lessonsDone);

// 4. Формируем строки сообщений и выводим их в терминал
const greetingText = 'Привет, ' + studentName + '!';
const doneText = 'Пройдено занятий: ' + lessonsDone;
const remainingText = 'Осталось пройти: ' + remaining;

console.log(greetingText);
console.log(doneText);
console.log(remainingText);
