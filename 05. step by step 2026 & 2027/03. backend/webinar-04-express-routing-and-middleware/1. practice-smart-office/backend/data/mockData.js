// СмартОфис — Временные mock-данные в памяти (Вебинары 4-5)
// На Вебинаре 6 этот файл полностью заменится на MySQL (backend/config/db.js и database/seed.sql).
// СВЯЗЬ С ФРОНТЕНДОМ: структура полей (camelCase: isPopular, roomId, bookingDate, totalPrice)
// совпадает с тем, что клиент ждёт в frontend/js/catalog.js, frontend/js/booking.js и frontend/js/my-bookings.js.
const rooms = [
  {
    id: 1,
    name: 'Мини-офис Focus',
    description: 'Идеальное тихое пространство для индивидуальной работы, важных звонков и глубокой концентрации. Оснащено эргономичной мебелью и монитором высокой четкости.',
    price: 450,
    capacity: 2,
    area: 12,
    equipment: 'Wi-Fi 500 Мбит/с, 4K Монитор, Эргономичное кресло, Климат-контроль',
    image: 'img/room-1.jpg',
    isPopular: 1
  },
  {
    id: 2,
    name: 'Конференц-зал Alpha',
    description: 'Просторный зал для проведения презентаций, совещаний с партнерами и командных брейнштормов с современным мультимедиа-оборудованием.',
    price: 1200,
    capacity: 15,
    area: 45,
    equipment: 'Wi-Fi 500 Мбит/с, Климат-контроль, Проектор 4K, Спикерфон, Маркерная доска',
    image: 'img/room-2.jpg',
    isPopular: 1
  },
  {
    id: 3,
    name: 'Опенспейс Hub',
    description: 'Удобное выделенное рабочее место в современном открытом пространстве с доступом к зоне отдыха и кофе-поинту.',
    price: 250,
    capacity: 1,
    area: 6,
    equipment: 'Wi-Fi 500 Мбит/с, Эргономичное кресло, Розетки 220V и USB, Кофе-поинт',
    image: 'img/room-3.jpg',
    isPopular: 1
  },
  {
    id: 4,
    name: 'Переговорная Solo',
    description: 'Компактная переговорная комната для встреч тет-а-тет или работы мини-команды. Оснащена Smart TV и удобной маркерной доской.',
    price: 600,
    capacity: 4,
    area: 16,
    equipment: 'Wi-Fi 500 Мбит/с, Спикерфон, Маркерная доска, Звукоизоляция, Smart TV 55"',
    image: 'img/room-4.jpg',
    isPopular: 0
  },
  {
    id: 5,
    name: 'Премиум Сьют Executive',
    description: 'Представительский офис повышенной комфортности с отдельной лаунж-зоной, кофемашиной и панорамным видом на город.',
    price: 1800,
    capacity: 6,
    area: 35,
    equipment: 'Wi-Fi 500 Мбит/с, Климат-контроль, Кофе-поинт, Звукоизоляция, Smart TV 55"',
    image: 'img/room-5.jpg',
    isPopular: 0
  },
  {
    id: 6,
    name: 'Творческая студия Design',
    description: 'Креативная мастерская для дизайнеров, архитекторов и разработчиков со студийным светом и большой магнитно-маркерной стеной.',
    price: 850,
    capacity: 8,
    area: 28,
    equipment: 'Wi-Fi 500 Мбит/с, 4K Монитор, Маркерная доска, Цветной принтер A3',
    image: 'img/room-6.jpg',
    isPopular: 0
  }
];

const bookings = [
  {
    id: 1,
    roomId: 1,
    roomName: 'Мини-офис Focus',
    bookingDate: '2026-12-25',
    hours: 3,
    totalPrice: 1350,
    comment: 'Нужен переходник HDMI'
  },
  {
    id: 2,
    roomId: 2,
    roomName: 'Конференц-зал Alpha',
    bookingDate: '2026-12-27',
    hours: 2,
    totalPrice: 2400,
    comment: 'Подготовить проектор к 10:00'
  }
];

let nextBookingId = 3;

function getNextBookingId() {
  const id = nextBookingId;
  nextBookingId += 1;
  return id;
}

// module.exports — открывает массивы и функцию другим файлам сервера через require('../data/mockData')
module.exports = {
  rooms: rooms,
  bookings: bookings,
  getNextBookingId: getNextBookingId
};
