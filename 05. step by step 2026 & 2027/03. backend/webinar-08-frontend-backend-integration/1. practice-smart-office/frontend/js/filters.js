// СмартОфис — Модуль поиска и сортировки комнат (frontend/js/filters.js)
// СВЯЗЬ С БЭКЕНДОМ: работает по массиву loadedRooms из frontend/js/catalog.js, загруженному с GET /api/rooms (backend/controllers/roomController.js)
function initFilters() {
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const sortAscBtn = document.getElementById('sortAsc');
  const sortDescBtn = document.getElementById('sortDesc');

  if (!searchInput && !sortSelect && !sortAscBtn && !sortDescBtn) {
    return;
  }

  let currentSort = 'default';

  function applyFilters() {
    // 1. Копируем список комнат, загруженный с сервера, чтобы не менять исходный массив
    let result = [];
    loadedRooms.forEach(function (room) {
      result.push(room);
    });

    // 2. Если пользователь ввёл текст в поиск — оставляем только подходящие по названию комнаты
    if (searchInput) {
      const query = searchInput.value.toLowerCase();
      if (query !== '') {
        const filtered = [];
        result.forEach(function (room) {
          const roomName = room.name.toLowerCase();
          const isMatched = roomName.includes(query);
          if (isMatched) {
            filtered.push(room);
          }
        });
        result = filtered;
      }
    }

    // 3. Сортируем найденные комнаты по цене (от дешёвых к дорогим или наоборот)
    if (currentSort === 'price-asc') {
      result.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (currentSort === 'price-desc') {
      result.sort(function (a, b) {
        return b.price - a.price;
      });
    }

    // 4. Перерисовываем карточки каталога на странице
    renderCatalog(result);
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      currentSort = sortSelect.value;
      applyFilters();
    });
  }

  if (sortAscBtn) {
    sortAscBtn.addEventListener('click', function () {
      currentSort = 'price-asc';
      if (sortSelect) {
        sortSelect.value = 'price-asc';
      }
      applyFilters();
    });
  }

  if (sortDescBtn) {
    sortDescBtn.addEventListener('click', function () {
      currentSort = 'price-desc';
      if (sortSelect) {
        sortSelect.value = 'price-desc';
      }
      applyFilters();
    });
  }
}
