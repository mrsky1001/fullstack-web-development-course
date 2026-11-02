// ==========================================================================
// СмартОфис — Модуль раздела «Мои бронирования» (my-bookings.js)
// Простой и понятный код для школьников
// ==========================================================================

function initMyBookings() {
  const container = document.getElementById('myBookingsList');
  if (!container) {
    return;
  }

  // Начальные тестовые данные, если в хранилище пусто
  if (!localStorage.getItem('myBookings')) {
    const initialList = [
      { id: '101', roomTitle: 'Мини-офис Focus', date: '2026-11-05', hours: 3, totalPrice: 1350 },
      { id: '102', roomTitle: 'Конференц-зал Alpha', date: '2026-11-07', hours: 2, totalPrice: 2400 }
    ];
    localStorage.setItem('myBookings', JSON.stringify(initialList));
  }

  function renderList() {
    const saved = localStorage.getItem('myBookings');
    let bookings = [];
    if (saved) {
      bookings = JSON.parse(saved);
    }

    if (bookings.length === 0) {
      container.innerHTML = '<p class="empty-bookings">У вас пока нет активных бронирований.</p>';
      return;
    }

    let html = '';
    for (let i = 0; i < bookings.length; i++) {
      const b = bookings[i];
      let dateText = b.date;
      if (!dateText) {
        dateText = 'Не указана';
      }

      html += `
        <div class="booking-item">
          <div class="booking-info">
            <h3>${b.roomTitle}</h3>
            <p class="booking-meta">Дата: ${dateText} | Длительность: ${b.hours} ч.</p>
            <p class="booking-price">Сумма: ${b.totalPrice} ₽</p>
          </div>
          <button class="btn-cancel" onclick="cancelBooking('${b.id}')">Отменить</button>
        </div>
      `;
    }

    container.innerHTML = html;
  }

  window.cancelBooking = function (id) {
    const saved = localStorage.getItem('myBookings');
    let bookings = [];
    if (saved) {
      bookings = JSON.parse(saved);
    }

    const updated = [];
    for (let i = 0; i < bookings.length; i++) {
      if (bookings[i].id !== id) {
        updated.push(bookings[i]);
      }
    }

    localStorage.setItem('myBookings', JSON.stringify(updated));
    renderList();
    alert('Бронирование отменено');
  };

  renderList();
}
