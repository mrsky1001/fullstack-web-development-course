// Шаг 2: Фильтрация массива через метод .filter()
// Теория по этой теме подробно описана в файле README.md в этой папке.

const searchInput = document.getElementById('searchInput');
const container = document.getElementById('catalogContainer');

function render(list) {
  if (!container) {
    return;
  }

  let html = '';
  list.forEach(function (room) {
    let equipmentHtml = '';
    const equipment = room.equipment || ['Wi-Fi', 'Рабочее место'];
    equipment.forEach(function (item) {
      equipmentHtml += '<li>' + item + '</li>';
    });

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
              <a href="../../1. practice-smart-office/site/pages/catalog.html" class="btn btn-outline">Подробнее</a>
              <a href="../../1. practice-smart-office/site/pages/catalog.html" class="btn btn-primary">Забронировать</a>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

if (searchInput) {
  render(OFFICE_ROOMS);

  searchInput.addEventListener('input', function () {
    const query = searchInput.value.toLowerCase().trim();

    // Метод .filter() оставляет только те комнаты, в названии которых есть введенный текст:
    const filtered = OFFICE_ROOMS.filter(function (room) {
      const roomTitle = room.title.toLowerCase();
      const isMatched = roomTitle.includes(query);
      return isMatched;
    });

    render(filtered);
    console.log('Найдено комнат:', filtered.length);
  });
}
