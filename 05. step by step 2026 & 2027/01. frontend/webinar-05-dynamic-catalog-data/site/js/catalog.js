// ==========================================================================
// СмартОфис — Модуль каталога и комнат (catalog.js)
// Простой и понятный код для школьников
// ==========================================================================

// Отрисовка списка комнат в каталоге
function renderCatalog(roomsList) {
  const container = document.getElementById('catalogContainer');
  if (!container) {
    return;
  }

  // Если передан отфильтрованный список — используем его, иначе берем полный массив OFFICE_ROOMS
  let list = OFFICE_ROOMS;
  if (roomsList) {
    list = roomsList;
  }

  if (list.length === 0) {
    container.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #666; padding: 40px;">По вашему запросу ничего не найдено</p>';
    return;
  }

  let html = '';

  for (let i = 0; i < list.length; i++) {
    const room = list[i];

    // Формируем список удобств простым циклом:
    let equipmentHtml = '';
    for (let j = 0; j < room.equipment.length; j++) {
      equipmentHtml += '<li>' + room.equipment[j] + '</li>';
    }

    html += `
      <div class="room-card">
        <div class="card-img-wrap">
          <img src="${room.image}" alt="${room.title}" class="card-img">
        </div>
        <div class="card-content">
          <h3 class="card-title">${room.title}</h3>
          <ul class="card-equipment">
            ${equipmentHtml}
          </ul>
          <div class="card-footer">
            <div class="card-price">${room.pricePerHour} ₽ <span>/ час</span></div>
            <div class="card-btns">
              <a href="room-details.html?id=${room.id}" class="btn btn-outline">Подробнее</a>
              <a href="booking.html?id=${room.id}" class="btn btn-primary">Забронировать</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

// Отображение детальной страницы комнаты (room-details.html)
function initRoomDetails() {
  const container = document.getElementById('roomDetailsContainer');
  if (!container) {
    return;
  }

  // Извлекаем id комнаты из адреса страницы: room-details.html?id=focus-1
  const params = new URLSearchParams(window.location.search);
  let roomId = params.get('id');
  if (!roomId) {
    roomId = 'focus-1';
  }

  // Ищем нужную комнату в массиве простым циклом
  let room = null;
  for (let i = 0; i < OFFICE_ROOMS.length; i++) {
    if (OFFICE_ROOMS[i].id === roomId) {
      room = OFFICE_ROOMS[i];
      break;
    }
  }

  // Если комната с таким id не найдена — берем первую по умолчанию
  if (!room) {
    room = OFFICE_ROOMS[0];
  }

  container.innerHTML = `
    <div class="room-details-card">
      <div class="room-details-gallery">
        <img src="${room.image}" alt="${room.title}" class="room-details-img">
      </div>
      <div class="room-details-info">
        <h1>${room.title}</h1>
        <p class="room-desc">${room.description}</p>
        <p><strong>Вместимость:</strong> ${room.capacity}</p>
        <p><strong>Площадь:</strong> ${room.area}</p>
        <div class="room-price-large">${room.pricePerHour} ₽ / час</div>
        <div class="room-details-actions">
          <a href="booking.html?id=${room.id}" class="btn btn-primary">Забронировать</a>
          <a href="catalog.html" class="btn btn-outline">← Назад в каталог</a>
        </div>
      </div>
    </div>
  `;
}
