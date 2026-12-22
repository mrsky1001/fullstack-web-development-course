// СмартОфис — Локальное бронирование (localStorage) до подключения серверного API
// СВЯЗЬ С БЭКЕНДОМ: маршрут POST /api/bookings создаётся в backend/routes/bookingRoutes.js и backend/controllers/bookingController.js.
// На Вебинаре 8 вместо localStorage здесь добавим fetch('/api/rooms') и fetch('/api/bookings', { method: 'POST', credentials: 'include' }).
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const roomSelect = document.getElementById('roomSelect');
  const hoursInput = document.getElementById('hoursInput');
  const dateInput = document.getElementById('bookingDate');
  const pricePerHourDisplay = document.getElementById('pricePerHour');
  const totalPriceDisplay = document.getElementById('totalPrice');
  const alertBox = document.getElementById('bookingAlert');
  const resultBox = document.getElementById('bookingResult');

  if (!form || !roomSelect || !hoursInput || !totalPriceDisplay) {
    return;
  }

  OFFICE_ROOMS.forEach(function (room) {
    const opt = document.createElement('option');
    opt.value = String(room.id);
    opt.textContent = room.name + ' (' + Number(room.price) + ' ₽/час)';
    roomSelect.appendChild(opt);
  });

  const params = new URLSearchParams(window.location.search);
  const urlId = params.get('id');
  if (urlId) {
    roomSelect.value = urlId;
  }

  function calculateTotal() {
    const hours = parseInt(hoursInput.value, 10) || 0;
    const selectedId = Number(roomSelect.value);

    let selectedRoom = null;
    OFFICE_ROOMS.forEach(function (room) {
      if (room.id === selectedId) {
        selectedRoom = room;
      }
    });

    if (selectedRoom) {
      if (pricePerHourDisplay) {
        pricePerHourDisplay.textContent = Number(selectedRoom.price) + ' ₽';
      }
      totalPriceDisplay.textContent = (hours * Number(selectedRoom.price)) + ' ₽';
    }
  }

  hoursInput.addEventListener('input', calculateTotal);
  roomSelect.addEventListener('change', calculateTotal);
  calculateTotal();

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const hours = parseInt(hoursInput.value, 10) || 1;
    const selectedId = Number(roomSelect.value);
    let selectedRoom = OFFICE_ROOMS[0];
    OFFICE_ROOMS.forEach(function (room) {
      if (room.id === selectedId) {
        selectedRoom = room;
      }
    });

    let bookingDate = '';
    if (dateInput) {
      bookingDate = dateInput.value;
    }

    const newBooking = {
      id: String(Date.now()),
      name: selectedRoom.name,
      image: selectedRoom.image,
      bookingDate: bookingDate,
      hours: hours,
      totalPrice: Number(selectedRoom.price) * hours
    };

    const saved = localStorage.getItem('myBookings');
    let bookings = [];
    if (saved) {
      bookings = JSON.parse(saved);
    }
    bookings.push(newBooking);
    localStorage.setItem('myBookings', JSON.stringify(bookings));

    setFormAlert(alertBox, 'Бронирование создано локально! Номер: #' + newBooking.id, 'success', false);
    form.classList.add('hidden');
    if (resultBox) {
      resultBox.classList.remove('hidden');
    }
    showToast('Бронирование сохранено (пока в localStorage)', 'success');
  });
}
