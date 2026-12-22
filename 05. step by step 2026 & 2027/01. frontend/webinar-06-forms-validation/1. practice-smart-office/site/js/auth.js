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
    // Останавливаем стандартную отправку и перезагрузку страницы браузером
    event.preventDefault();

    // Находим поля формы
    const loginInput = document.getElementById('login');
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirmPassword');
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');

    // ----------------------------------------------------------------------
    // СБРОС СТАРЫХ ОШИБОК: перед новой проверкой снимаем класс ошибки
    // ----------------------------------------------------------------------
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

    // Считываем значения полей и обрезаем пробелы по краям
    const loginValue = loginInput ? loginInput.value.trim() : '';
    const passwordValue = passwordInput ? passwordInput.value.trim() : '';
    const confirmValue = confirmInput ? confirmInput.value.trim() : '';
    const nameValue = nameInput ? nameInput.value.trim() : '';
    const emailValue = emailInput ? emailInput.value.trim() : '';
    const phoneValue = phoneInput ? phoneInput.value.trim() : '';

    // ----------------------------------------------------------------------
    // ПРОВЕРКА 1: Логин
    // ----------------------------------------------------------------------
    // Логин не должен быть пустым
    if (loginInput && loginValue === '') {
      loginInput.classList.add('is-invalid');
      isValid = false;
    }
    // Логин должен быть не короче 3 символов
    if (loginInput && loginValue !== '' && loginValue.length < 3) {
      loginInput.classList.add('is-invalid');
      isValid = false;
    }

    // ----------------------------------------------------------------------
    // ПРОВЕРКА 2: ФИО (если поле есть на странице)
    // ----------------------------------------------------------------------
    if (nameInput && nameValue === '') {
      nameInput.classList.add('is-invalid');
      isValid = false;
    }

    // ----------------------------------------------------------------------
    // ПРОВЕРКА 3: Email
    // ----------------------------------------------------------------------
    // Поле email не должно быть пустым
    if (emailInput && emailValue === '') {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }
    // Email обязательно должен содержать знак @
    if (emailInput && emailValue !== '' && !emailValue.includes('@')) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }
    // Email обязательно должен содержать точку
    if (emailInput && emailValue !== '' && !emailValue.includes('.')) {
      emailInput.classList.add('is-invalid');
      isValid = false;
    }

    // ----------------------------------------------------------------------
    // ПРОВЕРКА 4: Телефон (если поле есть на странице)
    // ----------------------------------------------------------------------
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

    // ----------------------------------------------------------------------
    // ПРОВЕРКА 5: Пароль
    // ----------------------------------------------------------------------
    // Пароль не должен быть пустым
    if (passwordInput && passwordValue === '') {
      passwordInput.classList.add('is-invalid');
      isValid = false;
    }
    // Пароль должен быть длиной от 6 символов
    if (passwordInput && passwordValue !== '' && passwordValue.length < 6) {
      passwordInput.classList.add('is-invalid');
      isValid = false;
    }

    // ----------------------------------------------------------------------
    // ПРОВЕРКА 6: Подтверждение пароля (если поле есть на странице)
    // ----------------------------------------------------------------------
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

    // Если хотя бы одно поле не прошло валидацию — прерываем
    if (!isValid) {
      return;
    }

    // ----------------------------------------------------------------------
    // РАБОТА С МАССИВОМ ПОЛЬЗОВАТЕЛЕЙ В LOCALSTORAGE
    // ----------------------------------------------------------------------
    // 1. Считываем массив пользователей из памяти браузера
    const usersJson = localStorage.getItem('users');
    let usersList = [];

    if (usersJson) {
      usersList = JSON.parse(usersJson);
    }

    // 2. Проверяем: не занят ли уже такой логин другим пользователем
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

    // 3. Создаем объект нового пользователя
    const newUser = {
      login: loginValue,
      name: nameValue || loginValue,
      email: emailValue,
      phone: phoneValue,
      password: passwordValue
    };

    // 4. Добавляем нового пользователя в массив и сохраняем в localStorage
    usersList.push(newUser);
    localStorage.setItem('users', JSON.stringify(usersList));

    // 5. Сразу авторизуем нового пользователя (создаем активную сессию в currentUser)
    const currentSession = {
      login: newUser.login,
      name: newUser.name,
      email: newUser.email
    };
    localStorage.setItem('currentUser', JSON.stringify(currentSession));

    alert('Регистрация прошла успешно! Добро пожаловать, ' + newUser.name);

    // Перенаправляем на главную страницу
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

    // Снимаем подсветку ошибок перед проверкой
    if (loginInput) {
      loginInput.classList.remove('is-invalid');
    }
    if (passwordInput) {
      passwordInput.classList.remove('is-invalid');
    }

    if (alertBox) {
      alertBox.style.display = 'none';
      alertBox.textContent = '';
    }

    let isValid = true;

    const loginValue = loginInput ? loginInput.value.trim() : '';
    const passwordValue = passwordInput ? passwordInput.value.trim() : '';

    // Проверяем заполненность логина
    if (loginValue === '') {
      if (loginInput) {
        loginInput.classList.add('is-invalid');
      }
      isValid = false;
    }

    // Проверяем заполненность пароля
    if (passwordValue === '') {
      if (passwordInput) {
        passwordInput.classList.add('is-invalid');
      }
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    // ----------------------------------------------------------------------
    // РЕАЛЬНАЯ ПРОВЕРКА АВТОРИЗАЦИИ ПО МАССИВУ ПОЛЬЗОВАТЕЛЕЙ
    // ----------------------------------------------------------------------
    // 1. Получаем массив пользователей из localStorage
    const usersJson = localStorage.getItem('users');
    let usersList = [];

    if (usersJson) {
      usersList = JSON.parse(usersJson);
    }

    let authenticatedUser = null;

    // 2. Вариант А: Проверка тестового администратора (admin / 12345)
    if (loginValue === 'admin' && passwordValue === '12345') {
      authenticatedUser = {
        login: 'admin',
        name: 'Администратор',
        email: 'admin@smartoffice.ru'
      };
    }

    // 3. Вариант Б: Поиск пользователя в сохраненном массиве пользователей
    if (!authenticatedUser) {
      usersList.forEach(function (user) {
        const isLoginMatch = user.login.toLowerCase() === loginValue.toLowerCase();
        const isPasswordMatch = user.password === passwordValue;

        if (isLoginMatch && isPasswordMatch) {
          authenticatedUser = user;
        }
      });
    }

    // 4. Обрабатываем результат проверки
    if (authenticatedUser) {
      // Сохраняем вошедшего пользователя в currentUser для шапки сайта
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
      // Если пользователь не найден или пароль не совпал
      if (alertBox) {
        alertBox.textContent = 'Неверный логин или пароль!';
        alertBox.className = 'form-alert alert-danger';
        alertBox.style.color = '#dc3545';
        alertBox.style.display = 'block';
      } else {
        alert('Неверный логин или пароль!');
      }

      if (loginInput) {
        loginInput.classList.add('is-invalid');
      }
      if (passwordInput) {
        passwordInput.classList.add('is-invalid');
      }
    }
  });
}

// 3. Отображение статуса пользователя в шапке сайта и выход (Logout)
function updateAuthUI() {
  const authNavBtn = document.getElementById('authNavBtn');
  if (!authNavBtn) {
    return;
  }

  const currentUserStr = localStorage.getItem('currentUser');

  if (currentUserStr) {
    const user = JSON.parse(currentUserStr);
    const displayName = user.name || user.login;

    // Меняем кнопку в шапке на имя пользователя с возможностью выхода
    authNavBtn.textContent = '👤 ' + displayName + ' (Выйти)';
    authNavBtn.href = '#';

    // При клике на имя — подтверждение выхода
    authNavBtn.addEventListener('click', function (event) {
      event.preventDefault();

      const isConfirmed = confirm('Вы действительно хотите выйти из профиля?');
      if (isConfirmed) {
        localStorage.removeItem('currentUser');
        window.location.reload();
      }
    });
  }
}
