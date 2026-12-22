// СмартОфис — Модуль раздела «Мои бронирования» (frontend/js/my-bookings.js)
// Загружает и удаляет заявки текущего пользователя через MySQL API
// СВЯЗЬ С БЭКЕНДОМ:
//   GET    /api/auth/check   -> backend/controllers/authController.js (check)
//   GET    /api/bookings/my  -> backend/routes/bookingRoutes.js (authMiddleware) -> backend/controllers/bookingController.js (getMyBookings)
//   DELETE /api/bookings/:id -> backend/routes/bookingRoutes.js (authMiddleware) -> backend/controllers/bookingController.js (remove)
async function initMyBookings() {
  const container = document.getElementById('myBookingsList');
  if (!container) {
    return;
  }

  // 1. Проверяем авторизацию (гостя отправляем на страницу входа)
  try {
    // СВЯЗЬ С БЭКЕНДОМ: GET /api/auth/check -> backend/controllers/authController.js (check)
    const authRes = await fetch('/api/auth/check', {
      credentials: 'include'
    });
    const authData = await authRes.json();
    if (!authData.authorized) {
      window.location.href = '/pages/login.html';
      return;
    }
  } catch (err) {
    console.error('Ошибка проверки авторизации:', err);
    container.innerHTML = '<p class="empty-bookings">Сервер недоступен. Проверьте запуск Node.js и MySQL.</p>';
    return;
  }

  function renderEmptyState() {
    container.innerHTML = `
      <div class="empty-bookings-box">
        <p class="empty-bookings">У вас пока нет активных бронирований.</p>
        <a href="/pages/catalog.html" class="btn btn-primary">Перейти в каталог</a>
      </div>
    `;
  }

  async function cancelBookingById(bookingId) {
    try {
      // СВЯЗЬ С БЭКЕНДОМ: DELETE /api/bookings/:id -> backend/controllers/bookingController.js (remove)
      // На сервере удаляется только собственная заявка (WHERE id = ? AND userId = ?)
      const response = await fetch('/api/bookings/' + encodeURIComponent(bookingId), {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.status === 401) {
        window.location.href = '/pages/login.html';
        return;
      }

      if (response.ok) {
        showToast('Бронирование #' + bookingId + ' отменено', 'success');
        await loadBookings();
      } else {
        const data = await response.json();
        let errorMessage = 'Не удалось отменить бронирование';
        if (data.error) {
          errorMessage = data.error;
        }
        showToast(errorMessage, 'danger');
      }
    } catch (err) {
      console.error('Ошибка отмены бронирования:', err);
      showToast('Сервер недоступен', 'danger');
    }
  }

  function renderBookings(bookings) {
    container.innerHTML = '';

    if (bookings.length === 0) {
      renderEmptyState();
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
      meta.textContent = 'Заявка #' + booking.id + ' | Дата: ' + booking.bookingDate + ' | Длительность: ' + booking.hours + ' ч.';

      info.appendChild(title);
      info.appendChild(meta);

      if (booking.comment) {
        const commentEl = document.createElement('p');
        commentEl.className = 'booking-comment';
        commentEl.textContent = 'Комментарий: ' + booking.comment;
        info.appendChild(commentEl);
      }

      const price = document.createElement('p');
      price.className = 'booking-price';
      price.textContent = 'Сумма: ' + Number(booking.totalPrice) + ' ₽';
      info.appendChild(price);

      leftBlock.appendChild(img);
      leftBlock.appendChild(info);

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn-cancel';
      cancelBtn.textContent = 'Отменить';
      cancelBtn.addEventListener('click', function () {
        cancelBookingById(booking.id);
      });

      card.appendChild(leftBlock);
      card.appendChild(cancelBtn);
      container.appendChild(card);
    });
  }

  async function loadBookings() {
    try {
      // СВЯЗЬ С БЭКЕНДОМ: GET /api/bookings/my -> backend/controllers/bookingController.js (getMyBookings)
      const response = await fetch('/api/bookings/my', {
        credentials: 'include'
      });

      if (response.status === 401) {
        window.location.href = '/pages/login.html';
        return;
      }

      if (!response.ok) {
        container.innerHTML = '<p class="empty-bookings">Не удалось загрузить список бронирований</p>';
        return;
      }

      const bookings = await response.json();
      renderBookings(bookings);
    } catch (err) {
      console.error('Ошибка загрузки бронирований:', err);
      container.innerHTML = '<p class="empty-bookings">Сервер недоступен. Проверьте запуск Node.js и MySQL.</p>';
    }
  }

  await loadBookings();
}
