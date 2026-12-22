// ==========================================================================
// СмартОфис — Модуль валидации форм и авторизации (auth.js)
// Простой, понятный и рабочий код для вебинара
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

    if (loginInput) loginInput.classList.remove('is-invalid');
    if (passwordInput) passwordInput.classList.remove('is-invalid');
    if (confirmInput) confirmInput.classList.remove('is-invalid');
    if (nameInput) nameInput.classList.remove('is-invalid');
    if (emailInput) emailInput.classList.remove('is-invalid');
    if (phoneInput) phoneInput.classList.remove('is-invalid');

    let isValid = true;

    const loginValue = loginInput ? loginInput.value.trim() : '';
    const passwordValue = passwordInput ? passwordInput.value.trim() : '';
    const confirmValue = confirmInput ? confirmInput.value.trim() : '';
    const nameValue = nameInput ? nameInput.value.trim() : '';
    const emailValue = emailInput ? emailInput.value.trim() : '';
    const phoneValue = phoneInput ? phoneInput.value.trim() : '';

    if (loginInput && loginValue === '') {
      loginInput.classList.add('is-invalid');
      isValid = false;
    }
    if (loginInput && loginValue !== '' && loginValue.length < 3) {
      loginInput.classList.add('is-invalid');
      isValid = false;
    }

    if (nameInput && nameValue === '') {
      nameInput.classList.add('is-invalid');
      isValid = false;
    }

    if (emailInput && emailValue === '') {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }
    if (emailInput && emailValue !== '' && !emailValue.includes('@')) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }
    if (emailInput && emailValue !== '' && !emailValue.includes('.')) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }

    if (phoneInput) {
      if (phoneValue === '') {
        phoneInput.classList.add('is-invalid');
        isValid = false;
      }
      const digitsOnly = phoneValue.replace(/\D/g, '');
      if (phoneValue !== '' && digitsOnly.length < 10) {
        phoneInput.classList.add('is-invalid');
        isValid = false;
      }
    }

    if (passwordInput && passwordValue === '') {
      passwordInput.classList.add('is-invalid');
      isValid = false;
    }
    if (passwordInput && passwordValue !== '' && passwordValue.length < 6) {
      passwordInput.classList.add('is-invalid');
      isValid = false;
    }

    if (confirmInput) {
      if (confirmValue === '') {
        confirmInput.classList.add('is-invalid');
        isValid = false;
      }
      if (confirmValue !== '' && confirmValue !== passwordValue) {
        confirmInput.classList.add('is-invalid');
        isValid = false;
      }
    }

    if (!isValid) {
      return;
    }

    const usersJson = localStorage.getItem('users');
    let usersList = [];
    if (usersJson) {
      usersList = JSON.parse(usersJson);
    }

    let isUserAlreadyExists = false;
    usersList.forEach(function (existingUser) {
      if (existingUser.login.toLowerCase() === loginValue.toLowerCase()) {
        isUserAlreadyExists = true;
      }
    });

    if (isUserAlreadyExists) {
      alert('Пользователь с логином "' + loginValue + '" уже зарегистрирован! Придумайте другой логин.');
      if (loginInput) {
        loginInput.classList.add('is-invalid');
      }
      return;
    }

    const newUser = {
      login: loginValue,
      name: nameValue || loginValue,
      email: emailValue,
      phone: phoneValue,
      password: passwordValue
    };

    usersList.push(newUser);
    localStorage.setItem('users', JSON.stringify(usersList));

    const currentSession = {
      login: newUser.login,
      name: newUser.name,
      email: newUser.email
    };
    localStorage.setItem('currentUser', JSON.stringify(currentSession));

    alert('Регистрация прошла успешно! Добро пожаловать, ' + newUser.name);
    window.location.href = '../index.html';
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

    if (loginInput) loginInput.classList.remove('is-invalid');
    if (passwordInput) passwordInput.classList.remove('is-invalid');

    if (alertBox) {
      alertBox.style.display = 'none';
      alertBox.textContent = '';
    }

    let isValid = true;
    const loginValue = loginInput ? loginInput.value.trim() : '';
    const passwordValue = passwordInput ? passwordInput.value.trim() : '';

    if (loginValue === '') {
      if (loginInput) loginInput.classList.add('is-invalid');
      isValid = false;
    }
    if (passwordValue === '') {
      if (passwordInput) passwordInput.classList.add('is-invalid');
      isValid = false;
    }

    if (!isValid) return;

    const usersJson = localStorage.getItem('users');
    let usersList = [];
    if (usersJson) {
      usersList = JSON.parse(usersJson);
    }

    let authenticatedUser = null;

    if (loginValue === 'admin' && passwordValue === '12345') {
      authenticatedUser = {
        login: 'admin',
        name: 'Администратор',
        email: 'admin@smartoffice.ru'
      };
    }

    if (!authenticatedUser) {
      usersList.forEach(function (user) {
        const isLoginMatch = user.login.toLowerCase() === loginValue.toLowerCase();
        const isPasswordMatch = user.password === passwordValue;

        if (isLoginMatch && isPasswordMatch) {
          authenticatedUser = user;
        }
      });
    }

    if (authenticatedUser) {
      const currentSession = {
        login: authenticatedUser.login,
        name: authenticatedUser.name || authenticatedUser.login,
        email: authenticatedUser.email || ''
      };

      localStorage.setItem('currentUser', JSON.stringify(currentSession));

      if (alertBox) {
        alertBox.textContent = 'Вход выполнен успешно!';
        alertBox.className = 'form-alert alert-success';
        alertBox.style.color = '#10b981';
        alertBox.style.display = 'block';
      }

      alert('Вход выполнен успешно! Добро пожаловать, ' + currentSession.name);
      window.location.href = '../index.html';
    } else {
      if (alertBox) {
        alertBox.textContent = 'Неверный логин или пароль!';
        alertBox.className = 'form-alert alert-danger';
        alertBox.style.color = '#dc3545';
        alertBox.style.display = 'block';
      } else {
        alert('Неверный логин или пароль!');
      }

      if (loginInput) loginInput.classList.add('is-invalid');
      if (passwordInput) passwordInput.classList.add('is-invalid');
    }
  });
}
