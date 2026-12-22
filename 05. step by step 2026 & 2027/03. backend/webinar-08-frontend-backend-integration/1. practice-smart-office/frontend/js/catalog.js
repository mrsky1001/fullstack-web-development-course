// СмартОфис — Модуль каталога и описания комнаты (frontend/js/catalog.js)
// СВЯЗЬ С БЭКЕНДОМ: данные загружаются через REST API из MySQL:
//   GET /api/rooms     -> backend/routes/roomRoutes.js -> backend/controllers/roomController.js (getAll)
//   GET /api/rooms/:id -> backend/routes/roomRoutes.js -> backend/controllers/roomController.js (getById)
// Оснащение (room.equipment) собирается на сервере через GROUP_CONCAT из таблиц room_equipment и equipment.

// Список комнат, загруженный с сервера (используется также в frontend/js/filters.js)
let loadedRooms = [];

// Отрисовка списка комнат в каталоге (frontend/pages/catalog.html)
function renderCatalog(roomsList) {
  const container = document.getElementById('catalogContainer');
  if (!container) {
    return;
  }

  let list = loadedRooms;
  if (roomsList) {
    list = roomsList;
  }

  if (list.length === 0) {
    container.innerHTML = '<p class="empty-message">По вашему запросу ничего не найдено</p>';
    return;
  }

  let html = '';

  list.forEach(function (room) {
    // Поле equipment приходит от сервера строкой через ', ' (собрано из room_equipment + equipment через GROUP_CONCAT)
    let equipmentHtml = '';
    if (room.equipment) {
      const equipmentItems = room.equipment.split(', ');
      equipmentItems.forEach(function (item) {
        if (item !== '') {
          equipmentHtml += '<li>' + item + '</li>';
        }
      });
    }

    html += `
      <div class="room-card">
        <div class="card-img-wrap">
          <img src="/${room.image}" alt="${room.name}" class="card-img">
        </div>
        <div class="card-content">
          <h3 class="card-title">${room.name}</h3>
          <ul class="card-equipment">
            ${equipmentHtml}
          </ul>
          <div class="card-footer">
            <div class="card-price">${Number(room.price)} ₽ <span>/ час</span></div>
            <div class="card-btns">
              <a href="/pages/room-details.html?id=${room.id}" class="btn btn-outline">Подробнее</a>
              <a href="/pages/booking.html?id=${room.id}" class="btn btn-primary">Забронировать</a>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// Загрузка каталога комнат с сервера
async function initCatalog() {
  const container = document.getElementById('catalogContainer');
  if (!container) {
    return;
  }

  try {
    // СВЯЗЬ С БЭКЕНДОМ: fetch('/api/rooms') вызывает roomController.getAll в backend/controllers/roomController.js
    // fetch(...) — встроенная функция браузера для отправки HTTP-запросов на сервер
    const response = await fetch('/api/rooms');
    if (!response.ok) {
      container.innerHTML = '<p class="empty-message">Не удалось загрузить каталог комнат</p>';
      return;
    }

    loadedRooms = await response.json();
    renderCatalog(loadedRooms);
  } catch (err) {
    console.error('Ошибка загрузки каталога:', err);
    container.innerHTML = '<p class="empty-message">Сервер недоступен. Проверьте запуск Node.js и MySQL.</p>';
  }
}

// Загрузка детальной страницы комнаты (frontend/pages/room-details.html?id=1)
async function initRoomDetails() {
  const container = document.getElementById('roomDetailsContainer');
  if (!container) {
    return;
  }

  // URLSearchParams — встроенный класс браузера для чтения параметров после «?» в адресе страницы (?id=1)
  const params = new URLSearchParams(window.location.search);
  let roomId = params.get('id');
  if (!roomId) {
    roomId = '1';
  }

  try {
    // СВЯЗЬ С БЭКЕНДОМ: fetch('/api/rooms/' + id) вызывает roomController.getById в backend/controllers/roomController.js
    // encodeURIComponent(...) — встроенная функция: безопасно кодирует значение для вставки в URL
    const response = await fetch('/api/rooms/' + encodeURIComponent(roomId));
    if (!response.ok) {
      container.innerHTML = '<p class="empty-message">Комната не найдена</p>';
      return;
    }

    const room = await response.json();

    // Разбиваем строку оснащения через ', ' в список пунктов <li>
    let equipmentHtml = '';
    if (room.equipment) {
      const equipmentItems = room.equipment.split(', ');
      equipmentItems.forEach(function (item) {
        if (item !== '') {
          equipmentHtml += '<li>' + item + '</li>';
        }
      });
    }

    container.innerHTML = `
      <div class="room-details-card">
        <div class="room-details-gallery">
          <img src="/${room.image}" alt="${room.name}" class="room-details-img">
        </div>
        <div class="room-details-info">
          <h1>${room.name}</h1>
          <p class="room-desc">${room.description}</p>
          <p><strong>Вместимость:</strong> до ${room.capacity} чел.</p>
          <p><strong>Площадь:</strong> ${Number(room.area)} м²</p>
          <ul class="card-equipment">
            ${equipmentHtml}
          </ul>
          <div class="room-price-large">${Number(room.price)} ₽ / час</div>
          <div class="room-details-actions">
            <a href="/pages/booking.html?id=${room.id}" class="btn btn-primary">Забронировать</a>
            <a href="/pages/catalog.html" class="btn btn-outline">← Назад в каталог</a>
          </div>
        </div>
      </div>
    `;
  } catch (err) {
    console.error('Ошибка загрузки комнаты:', err);
    container.innerHTML = '<p class="empty-message">Сервер недоступен. Проверьте запуск Node.js и MySQL.</p>';
  }
}
