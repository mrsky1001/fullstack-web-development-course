// ==========================================================================
// СмартОфис — Модуль навигации (navigation.js)
// Простой и понятный код для школьников
// ==========================================================================

function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname.toLowerCase();

  for (let i = 0; i < navLinks.length; i++) {
    const link = navLinks[i];
    link.classList.remove('active');

    const href = link.getAttribute('href');
    if (href) {
      // Имя файла из ссылки, например 'catalog.html'
      const fileName = href.replace('../', '').replace('pages/', '');

      // Для каждого метода .includes() заводим отдельную понятную константу:
      const isCurrentPage = currentPath.includes(fileName);
      const isRoomDetailsPage = currentPath.includes('room-details');
      const isCatalogLink = fileName.includes('catalog');

      if (fileName !== '') {
        if (isCurrentPage) {
          link.classList.add('active');
        } else if (isRoomDetailsPage && isCatalogLink) {
          link.classList.add('active');
        }
      }
    }

    link.addEventListener('click', function () {
      for (let j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove('active');
      }
      link.classList.add('active');
    });
  }

  // Если открыта Главная страница или ни одна ссылка не совпала
  const activeLink = document.querySelector('.nav-link.active');
  if (!activeLink) {
    if (navLinks.length > 0) {
      navLinks[0].classList.add('active');
    }
  }

  // Если пользователь вошел — выводим его имя на кнопке в шапке
  const userJson = localStorage.getItem('currentUser');
  if (userJson) {
    const user = JSON.parse(userJson);
    const authBtn = document.getElementById('authNavBtn');
    if (authBtn) {
      if (user.name) {
        authBtn.textContent = user.name;
      } else if (user.login) {
        authBtn.textContent = user.login;
      }
    }
  }
}
