// СмартОфис — Модуль навигации, уведомлений и проверки сессии (frontend/js/navigation.js)
// СВЯЗЬ С БЭКЕНДОМ:
//   GET  /api/auth/check  -> backend/routes/authRoutes.js -> backend/controllers/authController.js (check)
//   POST /api/auth/logout -> backend/routes/authRoutes.js -> backend/controllers/authController.js (logout)

// Показ всплывающего уведомления (toast) вместо стандартного alert()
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

// Подсветка активной ссылки и обновление шапки по серверной сессии
async function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname.toLowerCase();

  navLinks.forEach(function (link) {
    link.classList.remove('active');

    const href = link.getAttribute('href');
    if (href) {
      const fileName = href.replace('/pages/', '').replace('/', '');
      const isCurrentPage = currentPath.includes(fileName);
      const isRoomDetailsPage = currentPath.includes('room-details');
      const isBookingPage = currentPath.includes('booking.html');
      const isRegisterPage = currentPath.includes('register.html');
      const isCatalogLink = fileName.includes('catalog');
      const isLoginLink = fileName.includes('login');
      const isHomePage = currentPath === '/' && fileName === 'index.html';

      if (fileName !== '') {
        if (isCurrentPage || isHomePage) {
          link.classList.add('active');
        } else if ((isRoomDetailsPage || isBookingPage) && isCatalogLink) {
          link.classList.add('active');
        } else if (isRegisterPage && isLoginLink) {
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

  try {
    // СВЯЗЬ С БЭКЕНДОМ: проверяем активную сессию в backend/controllers/authController.js (check)
    // credentials: 'include' отправляет cookie connect.sid на сервер
    const response = await fetch('/api/auth/check', {
      credentials: 'include'
    });
    const data = await response.json();

    if (data.authorized) {
      if (myBookingsItem) {
        myBookingsItem.classList.remove('hidden');
      }

      if (authBtn) {
        let displayName = data.login;
        if (data.name) {
          displayName = data.name;
        }
        authBtn.textContent = displayName + ' (Выйти)';
        authBtn.href = '#';
        authBtn.classList.remove('active');
        authBtn.classList.add('nav-btn-logout');

        authBtn.addEventListener('click', async function (event) {
          event.preventDefault();
          try {
            // СВЯЗЬ С БЭКЕНДОМ: завершаем сессию в backend/controllers/authController.js (logout)
            await fetch('/api/auth/logout', {
              method: 'POST',
              credentials: 'include'
            });
            window.location.href = '/index.html';
          } catch (logoutErr) {
            console.error('Ошибка выхода:', logoutErr);
            showToast('Не удалось выйти из аккаунта', 'danger');
          }
        });
      }
    } else {
      if (myBookingsItem) {
        myBookingsItem.classList.add('hidden');
      }
      if (authBtn) {
        authBtn.textContent = 'Войти';
        authBtn.href = '/pages/login.html';
        authBtn.classList.remove('nav-btn-logout');
      }
    }
  } catch (err) {
    console.error('Ошибка проверки авторизации:', err);
  }
}
