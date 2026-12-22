// СмартОфис — Локальная авторизация (localStorage) до подключения серверного API
// СВЯЗЬ С БЭКЕНДОМ: маршруты POST /api/auth/register и POST /api/auth/login создаются на Вебинаре 7 в backend/routes/authRoutes.js
// и backend/controllers/authController.js (bcryptjs + express-session). На Вебинаре 8 переведём этот файл на fetch().
function setFormAlert(alertBox, message, type, allowHtml) {
  if (!alertBox) {
    return;
  }

  alertBox.className = 'form-alert';
  if (message === '') {
    alertBox.textContent = '';
    return;
  }

  if (type === 'success') {
    alertBox.classList.add('alert-success');
  } else {
    alertBox.classList.add('alert-danger');
  }

  if (allowHtml) {
    alertBox.innerHTML = message;
  } else {
    alertBox.textContent = message;
  }
}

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
    const alertBox = document.getElementById('registerAlert');

    setFormAlert(alertBox, '', '', false);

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

    // 1. Считываем значения полей формы регистрации
    let isValid = true;
    const loginValue = loginInput.value;
    const passwordValue = passwordInput.value;
    const confirmValue = confirmInput.value;
    const nameValue = nameInput.value;
    const emailValue = emailInput.value;
    const phoneValue = phoneInput.value;

    // 2. Проверяем каждое поле и подсвечиваем ошибки классом is-invalid
    if (loginValue.length < 3) {
      loginInput.classList.add('is-invalid');
      isValid = false;
    }
    if (nameValue === '') {
      nameInput.classList.add('is-invalid');
      isValid = false;
    }
    if (!emailValue.includes('@') || !emailValue.includes('.')) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }
    if (phoneValue.length < 10) {
      phoneInput.classList.add('is-invalid');
      isValid = false;
    }
    if (passwordValue.length < 6) {
      passwordInput.classList.add('is-invalid');
      isValid = false;
    }
    if (confirmValue !== passwordValue) {
      confirmInput.classList.add('is-invalid');
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    // 3. Проверяем, нет ли уже пользователя с таким же логином в localStorage
    const usersJson = localStorage.getItem('users');
    let usersList = [];
    if (usersJson) {
      usersList = JSON.parse(usersJson);
    }

    let exists = false;
    usersList.forEach(function (user) {
      if (user.login.toLowerCase() === loginValue.toLowerCase()) {
        exists = true;
      }
    });

    if (exists) {
      const errorMessage = 'Этот логин уже занят';
      setFormAlert(alertBox, errorMessage, 'danger', false);
      loginInput.classList.add('is-invalid');
      return;
    }

    // 4. Собираем объект нового пользователя, сохраняем в localStorage и показываем сообщение об успехе
    const newUser = {
      login: loginValue,
      name: nameValue,
      email: emailValue,
      phone: phoneValue,
      password: passwordValue
    };
    usersList.push(newUser);
    localStorage.setItem('users', JSON.stringify(usersList));

    const successMessage = 'Регистрация успешна! Теперь вы <a href="/pages/login.html">можете войти</a>.';
    setFormAlert(alertBox, successMessage, 'success', true);
    form.reset();
  });
}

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

    // 1. Считываем логин и пароль из формы входа
    const loginValue = loginInput.value;
    const passwordValue = passwordInput.value;

    // 2. Сначала проверяем встроенного тестового пользователя admin / 12345
    let authenticatedUser = null;
    if (loginValue === 'admin' && passwordValue === '12345') {
      authenticatedUser = { login: 'admin', name: 'Администратор' };
    }

    // 3. Если это не admin — ищем среди пользователей, зарегистрированных в localStorage
    if (!authenticatedUser) {
      const usersJson = localStorage.getItem('users');
      let usersList = [];
      if (usersJson) {
        usersList = JSON.parse(usersJson);
      }
      usersList.forEach(function (user) {
        if (user.login.toLowerCase() === loginValue.toLowerCase() && user.password === passwordValue) {
          authenticatedUser = user;
        }
      });
    }

    // 4. Если пользователь найден — сохраняем его в currentUser и переходим в каталог
    if (authenticatedUser) {
      const currentUserData = {
        login: authenticatedUser.login,
        name: authenticatedUser.name || authenticatedUser.login
      };
      localStorage.setItem('currentUser', JSON.stringify(currentUserData));
      window.location.href = '/pages/catalog.html';
    } else {
      const errorMessage = 'Неверный логин или пароль';
      setFormAlert(alertBox, errorMessage, 'danger', false);
    }
  });
}
