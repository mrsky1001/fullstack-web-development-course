// СмартОфис — Модуль регистрации и входа (frontend/js/auth.js)
// СВЯЗЬ С БЭКЕНДОМ: работает напрямую с сервером (/api/auth/*) и MySQL (таблица users) — без localStorage:
//   POST /api/auth/register -> backend/routes/authRoutes.js -> backend/controllers/authController.js (register)
//   POST /api/auth/login    -> backend/routes/authRoutes.js -> backend/controllers/authController.js (login)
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

// 1. Форма регистрации (frontend/pages/register.html)
function initRegisterForm() {
  const form = document.getElementById('registerForm');
  if (!form) {
    return;
  }

  const loginInput = document.getElementById('login');
  const loginError = document.getElementById('loginError');
  const registerFields = [
    loginInput,
    document.getElementById('password'),
    document.getElementById('confirmPassword'),
    document.getElementById('fullName'),
    document.getElementById('email'),
    document.getElementById('phone')
  ];

  // При вводе в любое поле сразу снимаем красную подсветку ошибки
  registerFields.forEach(function (field) {
    if (field) {
      field.addEventListener('input', function () {
        field.classList.remove('is-invalid');
        if (field === loginInput && loginError) {
          loginError.textContent = 'Введите логин (минимум 3 символа)';
        }
      });
    }
  });

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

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

    // 1. Считываем значения из полей формы регистрации
    let loginValue = '';
    if (loginInput) {
      loginValue = loginInput.value;
    }
    let passwordValue = '';
    if (passwordInput) {
      passwordValue = passwordInput.value;
    }
    let confirmValue = '';
    if (confirmInput) {
      confirmValue = confirmInput.value;
    }
    let nameValue = '';
    if (nameInput) {
      nameValue = nameInput.value;
    }
    let emailValue = '';
    if (emailInput) {
      emailValue = emailInput.value;
    }
    let phoneValue = '';
    if (phoneInput) {
      phoneValue = phoneInput.value;
    }

    // 2. Проверяем каждое поле и подсвечиваем ошибки классом is-invalid
    let isValid = true;

    if (loginInput && loginValue.length < 3) {
      loginInput.classList.add('is-invalid');
      isValid = false;
    }

    if (nameInput && nameValue === '') {
      nameInput.classList.add('is-invalid');
      isValid = false;
    }

    const hasAtSign = emailValue.includes('@');
    const hasDot = emailValue.includes('.');
    if (emailInput && (emailValue === '' || !hasAtSign || !hasDot)) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }

    if (phoneInput && phoneValue.length < 10) {
      phoneInput.classList.add('is-invalid');
      isValid = false;
    }

    if (passwordInput && passwordValue.length < 6) {
      passwordInput.classList.add('is-invalid');
      isValid = false;
    }

    if (confirmInput && (confirmValue === '' || confirmValue !== passwordValue)) {
      confirmInput.classList.add('is-invalid');
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    // 3. Формируем объект с данными нового пользователя для отправки на сервер
    // Имена полей (login, password, fullName, email, phone) совпадают с req.body в контроллере и таблицей users
    const registerData = {
      login: loginValue,
      password: passwordValue,
      fullName: nameValue,
      email: emailValue,
      phone: phoneValue
    };

    try {
      // 4. СВЯЗЬ С БЭКЕНДОМ: отправляем JSON на POST /api/auth/register -> backend/controllers/authController.js (register)
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', // Разрешает передачу и сохранение cookie сессии (см. cors в backend/server.js)
        body: JSON.stringify(registerData)
      });

      const data = await response.json();

      // 5. Показываем пользователю сообщение об успехе или ошибку от сервера
      if (response.ok) {
        const successMessage = 'Регистрация успешна! Теперь вы <a href="/pages/login.html">можете войти</a>.';
        setFormAlert(alertBox, successMessage, 'success', true);
        form.reset();
        showToast('Аккаунт создан успешно!', 'success');
      } else {
        let errorMessage = 'Ошибка регистрации';
        if (data.error) {
          errorMessage = data.error;
        }
        setFormAlert(alertBox, errorMessage, 'danger', false);

        const lowerError = errorMessage.toLowerCase();
        if (lowerError.includes('логин') && loginInput) {
          loginInput.classList.add('is-invalid');
          if (loginError) {
            loginError.textContent = errorMessage;
          }
        }
        if (lowerError.includes('email') && emailInput) {
          emailInput.classList.add('is-invalid');
        }
      }
    } catch (err) {
      console.error('Ошибка регистрации:', err);
      const networkErrorMessage = 'Сервер недоступен. Проверьте запуск Node.js и MySQL.';
      setFormAlert(alertBox, networkErrorMessage, 'danger', false);
    }
  });
}

// 2. Форма входа (frontend/pages/login.html)
function initLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) {
    return;
  }

  const loginFields = [
    document.getElementById('login'),
    document.getElementById('password')
  ];

  loginFields.forEach(function (field) {
    if (field) {
      field.addEventListener('input', function () {
        field.classList.remove('is-invalid');
      });
    }
  });

  form.addEventListener('submit', async function (event) {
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
    setFormAlert(alertBox, '', '', false);

    // 1. Считываем логин и пароль из формы входа
    let loginValue = '';
    if (loginInput) {
      loginValue = loginInput.value;
    }
    let passwordValue = '';
    if (passwordInput) {
      passwordValue = passwordInput.value;
    }

    // 2. Проверяем, что оба поля не пустые
    let isValid = true;
    if (loginValue === '') {
      if (loginInput) {
        loginInput.classList.add('is-invalid');
      }
      isValid = false;
    }
    if (passwordValue === '') {
      if (passwordInput) {
        passwordInput.classList.add('is-invalid');
      }
      isValid = false;
    }

    if (!isValid) {
      const emptyFieldsMessage = 'Введите логин и пароль';
      setFormAlert(alertBox, emptyFieldsMessage, 'danger', false);
      return;
    }

    // 3. Формируем объект с логином и паролем для отправки на сервер
    const loginData = {
      login: loginValue,
      password: passwordValue
    };

    try {
      // 4. СВЯЗЬ С БЭКЕНДОМ: отправляем логин/пароль на POST /api/auth/login -> backend/controllers/authController.js (login)
      // credentials: 'include' обязателен, чтобы браузер сохранил cookie сессии connect.sid от express-session
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(loginData)
      });

      const data = await response.json();

      // 5. Если вход успешен — переходим в каталог, иначе показываем ошибку
      if (response.ok) {
        const successMessage = 'Вход выполнен! Переходим в каталог...';
        setFormAlert(alertBox, successMessage, 'success', false);
        window.location.href = '/pages/catalog.html';
      } else {
        let errorMessage = 'Неверный логин или пароль';
        if (data.error) {
          errorMessage = data.error;
        }
        setFormAlert(alertBox, errorMessage, 'danger', false);
        if (loginInput) {
          loginInput.classList.add('is-invalid');
        }
        if (passwordInput) {
          passwordInput.classList.add('is-invalid');
        }
      }
    } catch (err) {
      console.error('Ошибка входа:', err);
      const networkErrorMessage = 'Сервер недоступен. Проверьте запуск Node.js и MySQL.';
      setFormAlert(alertBox, networkErrorMessage, 'danger', false);
    }
  });
}
