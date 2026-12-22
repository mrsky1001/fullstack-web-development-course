// СмартОфис — Локальная навигация (localStorage) до подключения серверной сессии
// СВЯЗЬ С БЭКЕНДОМ: маршруты GET /api/auth/check и POST /api/auth/logout создаются на Вебинаре 7 в backend/routes/authRoutes.js
// и backend/controllers/authController.js. На Вебинаре 8 переведём шапку на fetch() с credentials: 'include'.
function showToast(message, type) {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.className = 'toast-notification';

  if (type === 'success') {
    toast.classList.add('toast-success');
  } else if (type === 'danger') {
    toast.classList.add('toast-danger');
  }

  toast.classList.add('show');

  setTimeout(function () {
    toast.classList.remove('show');
  }, 3000);
}

function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname.toLowerCase();

  navLinks.forEach(function (link) {
    link.classList.remove('active');

    const href = link.getAttribute('href');
    if (href) {
      const fileName = href.replace('/pages/', '').replace('/', '');
      const isCurrentPage = currentPath.includes(fileName);
      const isRoomDetailsPage = currentPath.includes('room-details');
      const isCatalogLink = fileName.includes('catalog');
      const isHomePage = currentPath === '/' && fileName === 'index.html';

      if (fileName !== '') {
        if (isCurrentPage || isHomePage) {
          link.classList.add('active');
        } else if (isRoomDetailsPage && isCatalogLink) {
          link.classList.add('active');
        }
      }
    }
  });

  const activeLink = document.querySelector('.nav-link.active');
  if (!activeLink && navLinks.length > 0) {
    navLinks[0].classList.add('active');
  }

  const myBookingsItem = document.getElementById('myBookingsNavItem');
  const authBtn = document.getElementById('authNavBtn');

  if (myBookingsItem) {
    myBookingsItem.classList.remove('hidden');
  }

  const userJson = localStorage.getItem('currentUser');
  if (userJson && authBtn) {
    const user = JSON.parse(userJson);
    let displayName = user.login;
    if (user.name) {
      displayName = user.name;
    }
    authBtn.textContent = displayName + ' (Выйти)';
    authBtn.href = '#';
    authBtn.classList.remove('active');
    authBtn.classList.add('nav-btn-logout');

    authBtn.addEventListener('click', function (event) {
      event.preventDefault();
      localStorage.removeItem('currentUser');
      window.location.href = '/index.html';
    });
  }
}
