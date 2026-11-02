// Шаг 6: Калькулятор стоимости бронирования
// Теория по этой теме подробно описана в файле README.md в этой папке.

const roomSelect = document.getElementById('roomSelect');
const hoursInput = document.getElementById('hoursInput');
const pricePerHourEl = document.getElementById('pricePerHour');
const totalPriceEl = document.getElementById('totalPrice');

if (roomSelect && hoursInput) {
  // Заполняем выпадающий список комнатами через forEach:
  let optionsHtml = '';
  OFFICE_ROOMS.forEach(function (room) {
    optionsHtml += '<option value="' + room.id + '">' + room.title + ' — ' + room.pricePerHour + ' ₽/час</option>';
  });
  roomSelect.innerHTML = optionsHtml;

  function calculate() {
    const hours = parseInt(hoursInput.value, 10) || 1;
    const selectedId = roomSelect.value;

    let selectedRoom = null;
    OFFICE_ROOMS.forEach(function (room) {
      if (room.id === selectedId) {
        selectedRoom = room;
      }
    });

    if (!selectedRoom) {
      selectedRoom = OFFICE_ROOMS[0];
    }

    const total = selectedRoom.pricePerHour * hours;

    if (pricePerHourEl) {
      pricePerHourEl.textContent = selectedRoom.pricePerHour + ' ₽';
    }
    if (totalPriceEl) {
      totalPriceEl.textContent = total + ' ₽';
    }

    console.log('Пересчет стоимости:', hours, 'ч *', selectedRoom.pricePerHour, '₽ =', total, '₽');
  }

  roomSelect.addEventListener('change', calculate);
  hoursInput.addEventListener('input', calculate);

  calculate();
}
