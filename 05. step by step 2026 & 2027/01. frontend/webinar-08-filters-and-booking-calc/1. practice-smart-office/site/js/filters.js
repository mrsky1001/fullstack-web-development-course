// ==========================================================================
// СмартОфис — Модуль поиска и фильтрации комнат (filters.js)
// Простой и понятный код для школьников
// ==========================================================================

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
    // Делаем копию массива комнат через forEach
    let result = [];
    OFFICE_ROOMS.forEach(function (room) {
      result.push(room);
    });

    // 1. Поиск по названию
    if (searchInput) {
      const query = searchInput.value.trim().toLowerCase();
      if (query !== '') {
        const filtered = [];
        result.forEach(function (room) {
          const roomTitle = room.title.toLowerCase();
          const isMatched = roomTitle.includes(query);
          if (isMatched) {
            filtered.push(room);
          }
        });
        result = filtered;
      }
    }

    // 2. Сортировка по цене
    if (currentSort === 'price-asc') {
      result.sort(function (a, b) {
        return a.pricePerHour - b.pricePerHour;
      });
    } else if (currentSort === 'price-desc') {
      result.sort(function (a, b) {
        return b.pricePerHour - a.pricePerHour;
      });
    }

    // Отрисовываем отфильтрованный список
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
