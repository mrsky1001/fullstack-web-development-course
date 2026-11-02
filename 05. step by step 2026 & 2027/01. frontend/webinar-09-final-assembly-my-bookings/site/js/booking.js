// ==========================================================================
// СмартОфис — Модуль калькулятора бронирования (booking.js)
// Простой и понятный код для школьников
// ==========================================================================

function initBookingCalc() {
  const form = document.getElementById('bookingForm');
  const roomSelect = document.getElementById('roomSelect');
  const hoursInput = document.getElementById('hoursInput');
  const dateInput = document.getElementById('bookingDate');
  const pricePerHourDisplay = document.getElementById('pricePerHour');
  const totalPriceDisplay = document.getElementById('totalPrice');

  if (!roomSelect || !hoursInput || !totalPriceDisplay) {
    return;
  }

  // 1. Заполняем выпадающий список <select> всеми комнатами
  if (roomSelect.options.length === 0) {
    for (let i = 0; i < OFFICE_ROOMS.length; i++) {
      const room = OFFICE_ROOMS[i];
      const opt = document.createElement('option');
      opt.value = room.id;
      opt.textContent = room.title + ' (' + room.pricePerHour + ' ₽/час)';
      roomSelect.appendChild(opt);
    }

    // Если в адресе передан параметр ?id=..., выбираем эту комнату в списке
    const params = new URLSearchParams(window.location.search);
    const urlId = params.get('id');
    if (urlId) {
      roomSelect.value = urlId;
    }
  }

  // 2. Функция расчета общей стоимости
  function calculateTotal() {
    const hours = parseInt(hoursInput.value, 10) || 0;
    const selectedId = roomSelect.value;

    // Ищем выбранную комнату простым циклом
    let selectedRoom = null;
    for (let i = 0; i < OFFICE_ROOMS.length; i++) {
      if (OFFICE_ROOMS[i].id === selectedId) {
        selectedRoom = OFFICE_ROOMS[i];
        break;
      }
    }

    if (selectedRoom) {
      if (pricePerHourDisplay) {
        pricePerHourDisplay.textContent = selectedRoom.pricePerHour + ' ₽';
      }
      const total = hours * selectedRoom.pricePerHour;
      totalPriceDisplay.textContent = total + ' ₽';
    }
  }

  // Пересчитываем стоимость при изменении часов или выборе другой комнаты
  hoursInput.addEventListener('input', calculateTotal);
  roomSelect.addEventListener('change', calculateTotal);

  // Считаем сразу при открытии страницы
  calculateTotal();

  // 3. Отправка формы бронирования
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const hours = parseInt(hoursInput.value, 10) || 1;
      const selectedId = roomSelect.value;

      let selectedRoom = null;
      for (let i = 0; i < OFFICE_ROOMS.length; i++) {
        if (OFFICE_ROOMS[i].id === selectedId) {
          selectedRoom = OFFICE_ROOMS[i];
          break;
        }
      }

      let roomTitle = 'Офисная комната';
      let price = 0;
      if (selectedRoom) {
        roomTitle = selectedRoom.title;
        price = selectedRoom.pricePerHour * hours;
      }

      let bookingDate = '';
      if (dateInput) {
        bookingDate = dateInput.value;
      }

      // Сохраняем бронирование в localStorage
      const newBooking = {
        id: String(Date.now()),
        roomTitle: roomTitle,
        date: bookingDate,
        hours: hours,
        totalPrice: price
      };

      const saved = localStorage.getItem('myBookings');
      let bookings = [];
      if (saved) {
        bookings = JSON.parse(saved);
      }
      bookings.push(newBooking);
      localStorage.setItem('myBookings', JSON.stringify(bookings));

      alert('Бронирование успешно создано! Номер заявки: #' + newBooking.id);
      window.location.href = 'my-bookings.html';
    });
  }
}
