// Шаг 7: Поиск комнаты через .find() и вывод карточки
// Теория по этой теме подробно описана в файле README.md в этой папке.

const container = document.getElementById('roomDetailsContainer');

if (container) {
  const params = new URLSearchParams(window.location.search);
  let roomId = params.get('id');
  if (!roomId) {
    roomId = 'focus-1';
  }

  // Находим комнату в массиве объектов:
  let room = null;
  for (let i = 0; i < OFFICE_ROOMS.length; i++) {
    if (OFFICE_ROOMS[i].id === roomId) {
      room = OFFICE_ROOMS[i];
      break;
    }
  }

  if (!room) {
    container.innerHTML = `
      <h2 class="page-title">Комната не найдена</h2>
      <p class="page-subtitle">Пожалуйста, вернитесь в каталог и выберите комнату.</p>
    `;
  } else {
    container.innerHTML = `
      <div class="room-details-card">
        <div class="room-details-gallery">
          <img src="${room.image}" alt="${room.title}" class="room-details-img">
        </div>
        <div class="room-details-info">
          <h1 class="page-title">${room.title}</h1>
          <p class="room-desc">${room.description}</p>
          <p><strong>Вместимость:</strong> ${room.capacity}</p>
          <p><strong>Площадь:</strong> ${room.area}</p>
          <div class="room-price-large">${room.pricePerHour} ₽ / час</div>
          <a href="../../site/pages/booking.html?id=${room.id}" class="btn btn-primary btn-large">Забронировать эту комнату</a>
        </div>
      </div>
    `;
    console.log('Информация о комнате успешно отрисована:', room.title);
  }
}
