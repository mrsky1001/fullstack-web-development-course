// Шаг 1: Разбор веб-адреса с помощью встроенного класса URL
// Команда запуска: node main.js

const sampleAddress = 'http://localhost:3000/weather?city=Kazan&days=3';
// new URL(...) — встроенный в Node.js и браузер класс, который автоматически разбирает адрес на части
const parsedUrl = new URL(sampleAddress);

console.log('Протокол:', parsedUrl.protocol);
console.log('Хост (имя сервера):', parsedUrl.hostname);
console.log('Порт:', parsedUrl.port);
console.log('Путь маршрута:', parsedUrl.pathname);
// searchParams.get('ключ') — встроенный метод для чтения параметров после знака «?» в URL
console.log('Параметр city:', parsedUrl.searchParams.get('city'));
console.log('Параметр days:', parsedUrl.searchParams.get('days'));
