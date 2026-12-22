// СмартОфис — Модуль поиска и сортировки комнат (filters.js)
// Работает по массиву loadedRooms, полученному из MySQL через /api/rooms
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
    let result = [];
    loadedRooms.forEach(function (room) {
      result.push(room);
    });

    if (searchInput) {
      const query = searchInput.value.trim().toLowerCase();
      if (query !== '') {
        const filtered = [];
        result.forEach(function (room) {
          const roomName = String(room.name || '').toLowerCase();
          const isMatched = roomName.includes(query);
          if (isMatched) {
            filtered.push(room);
          }
        });
        result = filtered;
      }
    }

    if (currentSort === 'price-asc') {
      result.sort(function (a, b) {
        return Number(a.price) - Number(b.price);
      });
    } else if (currentSort === 'price-desc') {
      result.sort(function (a, b) {
        return Number(b.price) - Number(a.price);
      });
    }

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
