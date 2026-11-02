// Шаг 2: Список «Мои бронирования» и отмена записи
// Теория по этой теме подробно описана в файле README.md в этой папке.

const container = document.getElementById('myBookingsList');

function renderBookings() {
  if (!container) {
    return;
  }

  const saved = localStorage.getItem('smartoffice_bookings');
  let list = [];
  if (saved) {
    list = JSON.parse(saved);
  }

  if (list.length === 0) {
    container.innerHTML = '<p style="color: #94a3b8; text-align: center; padding: 30px;">У вас пока нет активных бронирований.</p>';
    return;
  }

  let html = '';
  for (let i = 0; i < list.length; i++) {
    const b = list[i];
    const title = b.roomTitle || 'Офисная комната';

    html += `
      <div class="booking-card" style="display: flex; justify-content: space-between; align-items: center; background: #ffffff; padding: 18px 24px; border-radius: 8px; margin-bottom: 12px; border: 1px solid #dddddd;">
        <div>
          <h3 style="color: #222222; margin: 0 0 6px;">${title}</h3>
          <p style="margin: 0; color: #666666; font-size: 14px;">Дата: ${b.date} | Часов: ${b.hours} | Итого: <strong style="color: #007bff;">${b.totalPrice} ₽</strong></p>
        </div>
        <button class="btn btn-danger" onclick="cancelBooking('${b.id}')" style="background: #ffffff; color: #dc3545; border: 1px solid #dc3545; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-weight: 600;">Отменить</button>
      </div>
    `;
  }

  container.innerHTML = html;
}

window.cancelBooking = function (id) {
  const saved = localStorage.getItem('smartoffice_bookings');
  let list = [];
  if (saved) {
    list = JSON.parse(saved);
  }

  const updated = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].id !== id) {
      updated.push(list[i]);
    }
  }

  localStorage.setItem('smartoffice_bookings', JSON.stringify(updated));
  renderBookings();
  console.log('Бронирование отменено, ID:', id);
};

// Заполняем тестовыми бронированиями, если хранилище пустое:
if (!localStorage.getItem('smartoffice_bookings')) {
  localStorage.setItem('smartoffice_bookings', JSON.stringify([
    { id: '101', roomTitle: 'Мини-офис Focus', date: '2026-11-01', hours: 3, totalPrice: 1350 },
    { id: '102', roomTitle: 'Конференц-зал Alpha', date: '2026-11-03', hours: 2, totalPrice: 2400 }
  ]));
}

renderBookings();
