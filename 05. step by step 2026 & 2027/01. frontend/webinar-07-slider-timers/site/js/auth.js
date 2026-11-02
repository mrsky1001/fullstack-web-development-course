// ==========================================================================
// СмартОфис — Модуль валидации форм и авторизации (auth.js)
// Простой и понятный код для школьников
// ==========================================================================

// 1. Форма регистрации (register.html)
function initRegisterForm() {
  const form = document.getElementById('registerForm');
  if (!form) {
    return;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const loginInput = document.getElementById('login');
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirmPassword');
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');

    // Снимаем красную подсветку ошибок перед проверкой
    if (loginInput) {
      loginInput.classList.remove('is-invalid');
    }
    if (passwordInput) {
      passwordInput.classList.remove('is-invalid');
    }
    if (confirmInput) {
      confirmInput.classList.remove('is-invalid');
    }
    if (nameInput) {
      nameInput.classList.remove('is-invalid');
    }
    if (emailInput) {
      emailInput.classList.remove('is-invalid');
    }
    if (phoneInput) {
      phoneInput.classList.remove('is-invalid');
    }

    let isValid = true;

    // Проверяем каждое поле: если пустое — подсвечиваем красным
    if (loginInput && loginInput.value.trim() === '') {
      loginInput.classList.add('is-invalid');
      isValid = false;
    }
    if (passwordInput && passwordInput.value.trim() === '') {
      passwordInput.classList.add('is-invalid');
      isValid = false;
    }
    if (confirmInput && confirmInput.value.trim() === '') {
      confirmInput.classList.add('is-invalid');
      isValid = false;
    }
    if (nameInput && nameInput.value.trim() === '') {
      nameInput.classList.add('is-invalid');
      isValid = false;
    }
    if (emailInput && emailInput.value.trim() === '') {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }
    if (phoneInput && phoneInput.value.trim() === '') {
      phoneInput.classList.add('is-invalid');
      isValid = false;
    }

    // Проверяем совпадение паролей
    if (passwordInput && confirmInput) {
      if (passwordInput.value !== confirmInput.value) {
        confirmInput.classList.add('is-invalid');
        isValid = false;
      }
    }

    // Если все поля заполнены верно — сохраняем пользователя
    if (isValid) {
      const user = {
        login: loginInput.value.trim(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim()
      };

      localStorage.setItem('currentUser', JSON.stringify(user));
      alert('Регистрация прошла успешно! Добро пожаловать, ' + user.name);

      window.location.href = '../index.html';
    }
  });
}

// 2. Форма входа (login.html)
function initLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) {
    return;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const loginInput = document.getElementById('login');
    const passwordInput = document.getElementById('password');
    const alertBox = document.getElementById('loginAlert');

    if (loginInput) {
      loginInput.classList.remove('is-invalid');
    }
    if (passwordInput) {
      passwordInput.classList.remove('is-invalid');
    }

    let isValid = true;

    if (loginInput && loginInput.value.trim() === '') {
      loginInput.classList.add('is-invalid');
      isValid = false;
    }
    if (passwordInput && passwordInput.value.trim() === '') {
      passwordInput.classList.add('is-invalid');
      isValid = false;
    }

    if (isValid) {
      const user = {
        login: loginInput.value.trim()
      };

      localStorage.setItem('currentUser', JSON.stringify(user));

      if (alertBox) {
        alertBox.textContent = 'Вход выполнен успешно!';
        alertBox.style.color = '#10b981';
      }

      alert('Вход выполнен успешно!');
      window.location.href = '../index.html';
    }
  });
}
