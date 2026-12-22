// СмартОфис — Каталог на локальных данных OFFICE_ROOMS (frontend/js/data.js)
// СВЯЗЬ С БЭКЕНДОМ: серверные маршруты GET /api/rooms и GET /api/rooms/:id создаются в backend/routes/roomRoutes.js
// и backend/controllers/roomController.js. На Вебинаре 8 здесь вместо OFFICE_ROOMS добавим вызовы fetch('/api/rooms').
let loadedRooms = [];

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
    let equipmentHtml = '';
    const equipmentItems = String(room.equipment || '').split(',');
    equipmentItems.forEach(function (item) {
      const cleanItem = item.trim();
      if (cleanItem !== '') {
        equipmentHtml += '<li>' + cleanItem + '</li>';
      }
    });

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

function initCatalog() {
  const container = document.getElementById('catalogContainer');
  if (!container) {
    return;
  }

  loadedRooms = OFFICE_ROOMS;
  renderCatalog(loadedRooms);
}

function initRoomDetails() {
  const container = document.getElementById('roomDetailsContainer');
  if (!container) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  let roomId = Number(params.get('id'));
  if (!roomId) {
    roomId = 1;
  }

  let room = null;
  OFFICE_ROOMS.forEach(function (item) {
    if (item.id === roomId) {
      room = item;
    }
  });

  if (!room) {
    container.innerHTML = '<p class="empty-message">Комната не найдена</p>';
    return;
  }

  let equipmentHtml = '';
  const equipmentItems = String(room.equipment || '').split(',');
  equipmentItems.forEach(function (item) {
    const cleanItem = item.trim();
    if (cleanItem !== '') {
      equipmentHtml += '<li>' + cleanItem + '</li>';
    }
  });

  container.innerHTML = `
    <div class="room-details-card">
      <div class="room-details-gallery">
        <img src="/${room.image}" alt="${room.name}" class="room-details-img">
      </div>
      <div class="room-details-info">
        <h1>${room.name}</h1>
        <p class="room-desc">${room.description}</p>
        <p><strong>Вместимость:</strong> ${room.capacity}</p>
        <p><strong>Площадь:</strong> ${room.area}</p>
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
}
