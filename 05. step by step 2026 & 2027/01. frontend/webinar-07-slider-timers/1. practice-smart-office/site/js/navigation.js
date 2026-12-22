// ==========================================================================
// СмартОфис — Модуль навигации (navigation.js)
// Простой и понятный код для школьников
// ==========================================================================

function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname.toLowerCase();

  navLinks.forEach(function (link) {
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
      navLinks.forEach(function (item) {
        item.classList.remove('active');
      });
      link.classList.add('active');
    });
  });

  // Если открыта Главная страница или ни одна ссылка не совпала
  const activeLink = document.querySelector('.nav-link.active');
  if (!activeLink) {
    if (navLinks.length > 0) {
      navLinks[0].classList.add('active');
    }
  }

  // Если пользователь вошел — выводим его имя на кнопке в шапке и даем возможность выйти
  const userJson = localStorage.getItem('currentUser');
  if (userJson) {
    const user = JSON.parse(userJson);
    const authBtn = document.getElementById('authNavBtn');
    if (authBtn) {
      const displayName = user.name || user.login;
      authBtn.textContent = '👤 ' + displayName + ' (Выйти)';
      authBtn.href = '#';

      authBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (confirm('Вы действительно хотите выйти из профиля?')) {
          localStorage.removeItem('currentUser');
          window.location.reload();
        }
      });
    }
  }
}
