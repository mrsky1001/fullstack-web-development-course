// Шаг 2: Список «Мои бронирования» и отмена записи
// Теория по этой теме подробно описана в файле README.md в этой папке.

const container = document.getElementById('myBookingsList');

function renderBookings() {
  if (!container) {
    return;
  }

  const saved = localStorage.getItem('myBookings');
  let list = [];
  if (saved) {
    list = JSON.parse(saved);
  }

  if (list.length === 0) {
    container.innerHTML = '<p class="empty-bookings">У вас пока нет активных бронирований.</p>';
    return;
  }

  let html = '';
  list.forEach(function (b) {
    const title = b.roomTitle || 'Офисная комната';

    html += `
      <div class="booking-card">
        <div class="booking-info">
          <h3>${title}</h3>
          <p class="booking-meta">Дата: ${b.date} | Часов: ${b.hours} | Итого: <strong>${b.totalPrice} ₽</strong></p>
        </div>
        <button class="btn btn-danger" onclick="cancelBooking('${b.id}')">Отменить</button>
      </div>
    `;
  });

  container.innerHTML = html;
}

window.cancelBooking = function (id) {
  const saved = localStorage.getItem('myBookings');
  let list = [];
  if (saved) {
    list = JSON.parse(saved);
  }

  const updated = [];
  list.forEach(function (item) {
    if (item.id !== id) {
      updated.push(item);
    }
  });

  localStorage.setItem('myBookings', JSON.stringify(updated));
  renderBookings();
  console.log('Бронирование отменено, ID:', id);
};

// Заполняем тестовыми бронированиями, если хранилище пустое:
if (!localStorage.getItem('myBookings')) {
  localStorage.setItem('myBookings', JSON.stringify([
    { id: '101', roomTitle: 'Мини-офис Focus', date: '2026-11-01', hours: 3, totalPrice: 1350 },
    { id: '102', roomTitle: 'Конференц-зал Alpha', date: '2026-11-03', hours: 2, totalPrice: 2400 }
  ]));
}

renderBookings();
