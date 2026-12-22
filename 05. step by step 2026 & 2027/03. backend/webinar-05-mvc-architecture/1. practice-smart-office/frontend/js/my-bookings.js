// СмартОфис — Локальный список броней (localStorage) до подключения серверного API
// СВЯЗЬ С БЭКЕНДОМ: маршруты GET /api/bookings/my и DELETE /api/bookings/:id создаются в backend/routes/bookingRoutes.js
// и backend/controllers/bookingController.js. На Вебинаре 8 переведём этот файл на fetch() с credentials: 'include'.
function initMyBookings() {
  const container = document.getElementById('myBookingsList');
  if (!container) {
    return;
  }

  if (!localStorage.getItem('myBookings')) {
    const initialList = [
      { id: '101', name: 'Мини-офис Focus', image: 'img/room-1.jpg', bookingDate: '2026-12-25', hours: 3, totalPrice: 1350 },
      { id: '102', name: 'Конференц-зал Alpha', image: 'img/room-2.jpg', bookingDate: '2026-12-27', hours: 2, totalPrice: 2400 }
    ];
    localStorage.setItem('myBookings', JSON.stringify(initialList));
  }

  function renderList() {
    const saved = localStorage.getItem('myBookings');
    let bookings = [];
    if (saved) {
      bookings = JSON.parse(saved);
    }

    container.innerHTML = '';

    if (bookings.length === 0) {
      container.innerHTML = `
        <div class="empty-bookings-box">
          <p class="empty-bookings">У вас пока нет активных бронирований.</p>
          <a href="/pages/catalog.html" class="btn btn-primary">Перейти в каталог</a>
        </div>
      `;
      return;
    }

    bookings.forEach(function (booking) {
      const card = document.createElement('div');
      card.className = 'booking-item';

      const leftBlock = document.createElement('div');
      leftBlock.className = 'booking-card-left';

      const img = document.createElement('img');
      img.src = '/' + booking.image;
      img.alt = booking.name;
      img.className = 'booking-thumb';

      const info = document.createElement('div');
      info.className = 'booking-info';

      const title = document.createElement('h3');
      title.textContent = booking.name;

      const meta = document.createElement('p');
      meta.className = 'booking-meta';
      meta.textContent = 'Заявка #' + booking.id + ' | Дата: ' + (booking.bookingDate || 'Не указана') + ' | Длительность: ' + booking.hours + ' ч.';

      const price = document.createElement('p');
      price.className = 'booking-price';
      price.textContent = 'Сумма: ' + Number(booking.totalPrice) + ' ₽';

      info.appendChild(title);
      info.appendChild(meta);
      info.appendChild(price);
      leftBlock.appendChild(img);
      leftBlock.appendChild(info);

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn-cancel';
      cancelBtn.textContent = 'Отменить';
      cancelBtn.addEventListener('click', function () {
        const updated = [];
        bookings.forEach(function (item) {
          if (item.id !== booking.id) {
            updated.push(item);
          }
        });
        localStorage.setItem('myBookings', JSON.stringify(updated));
        renderList();
        showToast('Бронирование отменено', 'success');
      });

      card.appendChild(leftBlock);
      card.appendChild(cancelBtn);
      container.appendChild(card);
    });
  }

  renderList();
}
