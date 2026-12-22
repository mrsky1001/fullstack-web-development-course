// Шаг 5: Отрисовка каталога через метод .map()
// Теория по этой теме подробно описана в файле README.md в этой папке.

const container = document.getElementById('catalogContainer');

if (container) {
  // Метод .map() перебирает каждую комнату и возвращает HTML-карточку:
  const cardsHtml = OFFICE_ROOMS.map(function (room) {
    // Собираем список удобств через forEach:
    let equipmentHtml = '';
    room.equipment.forEach(function (item) {
      equipmentHtml += '<li>' + item + '</li>';
    });

    return `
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
              <a href="../../1. practice-smart-office/site/pages/booking.html?id=${room.id}" class="btn btn-primary">Забронировать</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = cardsHtml;
  console.log('Каталог успешно отрисован! Комнат показано:', OFFICE_ROOMS.length);
}
