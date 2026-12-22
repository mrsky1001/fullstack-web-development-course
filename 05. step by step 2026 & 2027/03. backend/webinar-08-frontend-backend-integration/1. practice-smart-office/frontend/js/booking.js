// СмартОфис — Модуль оформления бронирования (frontend/js/booking.js)
// Доступен только авторизованным пользователям, сохраняет заявки в MySQL
// СВЯЗЬ С БЭКЕНДОМ:
//   GET  /api/auth/check -> backend/controllers/authController.js (check)
//   GET  /api/rooms      -> backend/controllers/roomController.js (getAll)
//   POST /api/bookings   -> backend/routes/bookingRoutes.js (защищён authMiddleware) -> backend/controllers/bookingController.js (create)
// Вспомогательная функция: получаем сегодняшнюю дату в виде строки 'YYYY-MM-DD'
function getLocalTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  let month = now.getMonth() + 1; // В JavaScript месяцы считаются с 0, поэтому прибавляем 1
  let day = now.getDate();

  // Если месяц или день меньше 10, дописываем впереди ноль (например, 5 -> '05')
  if (month < 10) {
    month = '0' + month;
  }
  if (day < 10) {
    day = '0' + day;
  }

  return year + '-' + month + '-' + day;
}

async function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const roomSelect = document.getElementById('roomSelect');
  const hoursInput = document.getElementById('hoursInput');
  const dateInput = document.getElementById('bookingDate');
  const commentInput = document.getElementById('commentInput');
  const pricePerHourDisplay = document.getElementById('pricePerHour');
  const totalPriceDisplay = document.getElementById('totalPrice');
  const alertBox = document.getElementById('bookingAlert');
  const resultBox = document.getElementById('bookingResult');

  if (!form || !roomSelect || !hoursInput || !totalPriceDisplay) {
    return;
  }

  // 1. Проверяем авторизацию на сервере (гостя перенаправляем на вход)
  try {
    // СВЯЗЬ С БЭКЕНДОМ: запрос к GET /api/auth/check в backend/controllers/authController.js (check)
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
    setFormAlert(alertBox, 'Сервер недоступен. Проверьте запуск Node.js и MySQL.', 'danger', false);
    return;
  }

  // 2. Устанавливаем сегодняшнюю дату как минимально допустимую
  const todayStr = getLocalTodayString();
  if (dateInput) {
    dateInput.min = todayStr;
    if (!dateInput.value) {
      dateInput.value = todayStr;
    }
  }

  let roomsList = [];

  function calculateTotal() {
    // 1. Берём введённое количество часов и выбранный ID комнаты
    const hours = Number(hoursInput.value);
    const selectedId = Number(roomSelect.value);

    // 2. Ищем выбранную комнату в загруженном списке roomsList
    // Используем ==, потому что из <select> приходит строка '1', а id из БД — число 1
    let selectedRoom = null;
    roomsList.forEach(function (room) {
      if (room.id == selectedId) {
        selectedRoom = room;
      }
    });

    // 3. Если комната нашлась — показываем цену за час и итоговую стоимость
    if (selectedRoom) {
      if (pricePerHourDisplay) {
        pricePerHourDisplay.textContent = Number(selectedRoom.price) + ' ₽';
      }
      const totalPrice = hours * Number(selectedRoom.price);
      totalPriceDisplay.textContent = totalPrice + ' ₽';
    }
  }

  // 3. Загружаем список комнат с сервера и заполняем <select>
  try {
    // СВЯЗЬ С БЭКЕНДОМ: запрос к GET /api/rooms в backend/controllers/roomController.js (getAll)
    const roomsRes = await fetch('/api/rooms');
    if (!roomsRes.ok) {
      setFormAlert(alertBox, 'Не удалось загрузить список комнат', 'danger', false);
      return;
    }

    roomsList = await roomsRes.json();
    roomSelect.innerHTML = '';

    // Добавляем каждую комнату как пункт <option> в выпадающий список
    roomsList.forEach(function (room) {
      const opt = document.createElement('option');
      opt.value = room.id;
      opt.textContent = room.name + ' (' + Number(room.price) + ' ₽/час)';
      roomSelect.appendChild(opt);
    });

    // URLSearchParams — встроенный класс браузера для чтения параметра ?id=... из адресной строки
    const params = new URLSearchParams(window.location.search);
    const urlId = params.get('id');
    if (urlId) {
      let hasMatchingRoom = false;
      roomsList.forEach(function (room) {
        if (room.id == urlId) {
          hasMatchingRoom = true;
        }
      });
      if (hasMatchingRoom) {
        roomSelect.value = urlId;
      }
    }

    calculateTotal();
  } catch (err) {
    console.error('Ошибка загрузки комнат:', err);
    setFormAlert(alertBox, 'Не удалось загрузить список комнат с сервера', 'danger', false);
    return;
  }

  hoursInput.addEventListener('input', calculateTotal);
  roomSelect.addEventListener('change', calculateTotal);

  // 4. Отправка заявки на сервер: POST /api/bookings
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    setFormAlert(alertBox, '', '', false);

    // 4.1. Считываем значения, которые пользователь выбрал в форме
    const roomId = Number(roomSelect.value);
    const hours = Number(hoursInput.value);
    let bookingDate = '';
    if (dateInput) {
      bookingDate = dateInput.value;
    }
    let comment = '';
    if (commentInput) {
      comment = commentInput.value;
    }

    // 4.2. Проверяем, что дата не в прошлом и количество часов от 1 до 24
    if (!bookingDate || bookingDate < getLocalTodayString()) {
      const dateErrorMessage = 'Дата бронирования не может быть в прошлом';
      setFormAlert(alertBox, dateErrorMessage, 'danger', false);
      return;
    }

    if (!hours || hours < 1 || hours > 24) {
      const hoursErrorMessage = 'Укажите количество часов от 1 до 24';
      setFormAlert(alertBox, hoursErrorMessage, 'danger', false);
      return;
    }

    // 4.3. Формируем объект с данными заявки для отправки на сервер
    // Поля в стиле camelCase (roomId, bookingDate, hours, comment) совпадают с req.body на сервере и таблицей bookings
    const bookingData = {
      roomId: roomId,
      bookingDate: bookingDate,
      hours: hours,
      comment: comment
    };

    try {
      // 4.4. СВЯЗЬ С БЭКЕНДОМ: POST /api/bookings -> backend/middleware/authMiddleware.js -> backend/controllers/bookingController.js (create)
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(bookingData)
      });

      const data = await response.json();

      // Если сервер (authMiddleware) вернул 401 — сессия истекла, отправляем на страницу входа
      if (response.status === 401) {
        window.location.href = '/pages/login.html';
        return;
      }

      // 4.5. Показываем пользователю сообщение об успехе или текст ошибки от сервера
      if (response.ok) {
        const successMessage = 'Бронирование создано! Номер заявки: #' + data.bookingId;
        setFormAlert(alertBox, successMessage, 'success', false);
        form.classList.add('hidden');
        if (resultBox) {
          resultBox.classList.remove('hidden');
        }
        const toastMessage = 'Заявка #' + data.bookingId + ' сохранена в базе данных';
        showToast(toastMessage, 'success');
      } else {
        let errorMessage = 'Ошибка создания бронирования';
        if (data.error) {
          errorMessage = data.error;
        }
        setFormAlert(alertBox, errorMessage, 'danger', false);
      }
    } catch (err) {
      console.error('Ошибка создания бронирования:', err);
      const networkErrorMessage = 'Сервер недоступен. Проверьте запуск Node.js и MySQL.';
      setFormAlert(alertBox, networkErrorMessage, 'danger', false);
    }
  });
}
