// Шаг 2: Встроенные возможности среды Node.js
// Команда запуска: node main.js

// process — глобальный встроенный объект Node.js с информацией о запущенной программе и ОС
console.log('Версия Node.js на этом компьютере:', process.version);
console.log('Платформа ОС:', process.platform);

// __dirname — абсолютный путь к папке, в которой лежит текущий файл (удобно для склейки путей)
console.log('Текущая папка (__dirname):', __dirname);
// __filename — полный путь к самому этому файлу
console.log('Текущий файл (__filename):', __filename);
