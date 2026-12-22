// СмартОфис — Контроллер авторизации (MVC — Controller)
// Методы: register, login, logout, check (bcryptjs + express-session)
// СВЯЗЬ С БД: работает с таблицей users (database/schema.sql)
// СВЯЗЬ С РОУТАМИ: подключается в backend/routes/authRoutes.js
// СВЯЗЬ С ФРОНТЕНДОМ:
//   register / login -> вызываются из frontend/js/auth.js (страницы register.html и login.html)
//   logout / check   -> вызываются из frontend/js/navigation.js (шапка сайта), frontend/js/booking.js и frontend/js/my-bookings.js

// bcryptjs — библиотека для необратимого хеширования паролей (hash) и их проверки (compare)
const bcrypt = require('bcryptjs');
// Подключаем пул MySQL (см. backend/config/db.js)
const db = require('../config/db');

// POST /api/auth/register — регистрация нового пользователя
// СВЯЗЬ С ФРОНТЕНДОМ: поля login, password, fullName, email, phone отправляются формой в frontend/js/auth.js
exports.register = async function (req, res) {
  try {
    // 1. Забираем данные нового пользователя из тела запроса (req.body)
    const login = req.body.login;
    const password = req.body.password;
    const fullName = req.body.fullName;
    const email = req.body.email;
    const phone = req.body.phone;

    // 2. Проверяем, что все обязательные поля заполнены
    if (!login || !password || !fullName || !email || !phone) {
      const errorResponse = { error: 'Заполните все обязательные поля' };
      return res.status(400).json(errorResponse);
    }

    // 3. Проверяем минимальную длину логина и пароля
    if (login.length < 3) {
      const errorResponse = { error: 'Логин должен содержать минимум 3 символа' };
      return res.status(400).json(errorResponse);
    }

    if (password.length < 6) {
      const errorResponse = { error: 'Пароль должен содержать минимум 6 символов' };
      return res.status(400).json(errorResponse);
    }

    // 4. Простая проверка email (должны быть символы @ и точка) и длины телефона
    const hasAtSign = email.includes('@');
    const hasDot = email.includes('.');
    if (!hasAtSign || !hasDot) {
      const errorResponse = { error: 'Введите корректный email' };
      return res.status(400).json(errorResponse);
    }

    if (phone.length < 10) {
      const errorResponse = { error: 'Введите корректный номер телефона (минимум 10 символов)' };
      return res.status(400).json(errorResponse);
    }

    // 5. Проверяем в таблице users, не занят ли уже такой логин или email
    const existingResult = await db.query(
      'SELECT id, login, email FROM users WHERE login = ? OR email = ?',
      [login, email]
    );
    const existing = existingResult[0];
    if (existing.length > 0) {
      if (existing[0].login.toLowerCase() === login.toLowerCase()) {
        const errorResponse = { error: 'Этот логин уже занят' };
        return res.status(400).json(errorResponse);
      }
      const errorResponse = { error: 'Этот email уже зарегистрирован' };
      return res.status(400).json(errorResponse);
    }

    // 6. Хешируем пароль (bcrypt.hash создаёт необратимый хеш; открытый пароль в БД не сохраняется)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 7. Записываем нового пользователя в таблицу users в MySQL
    const insertResult = await db.query(
      'INSERT INTO users (login, password, fullName, email, phone) VALUES (?, ?, ?, ?, ?)',
      [login, hashedPassword, fullName, email, phone]
    );
    const result = insertResult[0];

    // 8. Формируем объект успешного ответа и отправляем со статусом 201 (Создано)
    const successResponse = {
      message: 'Регистрация успешна!',
      userId: result.insertId
    };
    return res.status(201).json(successResponse);
  } catch (err) {
    console.error('Ошибка регистрации:', err);
    // Обработка ошибки уникальности MySQL, если логин или email уже существуют в базе
    if (err.code === 'ER_DUP_ENTRY') {
      if (err.sqlMessage && err.sqlMessage.includes('email')) {
        const errorResponse = { error: 'Этот email уже зарегистрирован' };
        return res.status(400).json(errorResponse);
      }
      const errorResponse = { error: 'Этот логин уже занят' };
      return res.status(400).json(errorResponse);
    }
    const serverErrorResponse = { error: 'Ошибка сервера при регистрации. Проверьте подключение к MySQL.' };
    return res.status(500).json(serverErrorResponse);
  }
};

// POST /api/auth/login — вход в систему и создание серверной сессии
// СВЯЗЬ С ФРОНТЕНДОМ: вызывается в frontend/js/auth.js (initLoginForm) с credentials: 'include'
exports.login = async function (req, res) {
  try {
    // 1. Забираем логин и пароль из тела запроса (req.body)
    const login = req.body.login;
    const password = req.body.password;

    // 2. Проверяем, что оба поля заполнены
    if (!login || !password) {
      const errorResponse = { error: 'Введите логин и пароль' };
      return res.status(400).json(errorResponse);
    }

    // 3. Ищем пользователя с таким логином в таблице users
    const usersResult = await db.query('SELECT * FROM users WHERE login = ?', [login]);
    const users = usersResult[0];
    if (users.length === 0) {
      const errorResponse = { error: 'Неверный логин или пароль' };
      return res.status(401).json(errorResponse);
    }

    // 4. Сравниваем введённый пароль с хешем из MySQL через bcrypt.compare(...)
    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const errorResponse = { error: 'Неверный логин или пароль' };
      return res.status(401).json(errorResponse);
    }

    // 5. Сохраняем данные вошедшего пользователя в серверной сессии (express-session)
    req.session.userId = user.id;
    req.session.userLogin = user.login;
    req.session.userName = user.fullName;

    // 6. Явно сохраняем сессию (чтобы cookie connect.sid успела записаться до перехода на другую страницу)
    req.session.save(function (saveErr) {
      if (saveErr) {
        console.error('Ошибка сохранения сессии:', saveErr);
        const serverErrorResponse = { error: 'Не удалось создать сессию' };
        return res.status(500).json(serverErrorResponse);
      }

      const successResponse = {
        message: 'Вход выполнен',
        userId: user.id,
        login: user.login,
        name: user.fullName
      };
      return res.json(successResponse);
    });
  } catch (err) {
    console.error('Ошибка авторизации:', err);
    const serverErrorResponse = { error: 'Ошибка сервера при входе. Проверьте подключение к MySQL.' };
    return res.status(500).json(serverErrorResponse);
  }
};

// POST /api/auth/logout — выход из системы (удаление сессии и cookie)
// СВЯЗЬ С ФРОНТЕНДОМ: вызывается по клику на кнопку «Выйти» в frontend/js/navigation.js
exports.logout = function (req, res) {
  // 1. Уничтожаем сессию на сервере
  req.session.destroy(function (err) {
    if (err) {
      console.error('Ошибка выхода:', err);
      const serverErrorResponse = { error: 'Не удалось завершить сессию' };
      return res.status(500).json(serverErrorResponse);
    }

    // 2. Удаляем cookie сессии в браузере и отправляем подтверждение выхода
    res.clearCookie('connect.sid');
    const successResponse = { message: 'Вы вышли из системы' };
    return res.json(successResponse);
  });
};

// GET /api/auth/check — проверка активной сессии для шапки и закрытых страниц
// СВЯЗЬ С ФРОНТЕНДОМ: вызывается при загрузке каждой страницы в frontend/js/navigation.js, booking.js и my-bookings.js
exports.check = function (req, res) {
  // 1. Если пользователь вошёл — возвращаем authorized: true и его данные из сессии
  if (req.session && req.session.userId) {
    const authStatusResponse = {
      authorized: true,
      userId: req.session.userId,
      login: req.session.userLogin,
      name: req.session.userName
    };
    return res.json(authStatusResponse);
  }

  // 2. Если сессии нет — возвращаем authorized: false
  const guestStatusResponse = { authorized: false };
  return res.json(guestStatusResponse);
};
