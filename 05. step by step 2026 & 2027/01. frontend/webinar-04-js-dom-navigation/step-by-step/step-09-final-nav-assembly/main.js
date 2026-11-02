// Шаг 9: Финальная сборка скрипта навигации
// Теория по этой теме подробно описана в файле README.md в этой папке.

initNavigation();

function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname.toLowerCase();

  for (let i = 0; i < navLinks.length; i++) {
    const link = navLinks[i];
    link.classList.remove('active');

    const href = link.getAttribute('href');
    if (href) {
      const fileName = href.replace('../', '').replace('pages/', '');
      if (fileName !== '' && currentPath.includes(fileName)) {
        link.classList.add('active');
      } else if (currentPath.includes('room-details') && fileName.includes('catalog')) {
        link.classList.add('active');
      }
    }

    link.addEventListener('click', function () {
      for (let j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove('active');
      }
      link.classList.add('active');
    });
  }

  const activeLink = document.querySelector('.nav-link.active');
  if (!activeLink && navLinks.length > 0) {
    navLinks[0].classList.add('active');
  }

  console.log('Интерактивная навигация СмартОфис успешно инициализирована.');
}
