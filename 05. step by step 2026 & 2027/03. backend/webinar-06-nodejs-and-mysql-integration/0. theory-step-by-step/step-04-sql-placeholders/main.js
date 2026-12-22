// Шаг 4: Имитация работы db.query(sql, params) из библиотеки mysql2
// Запуск: node main.js

const fakeDb = {
  query: async function (sql, params) {
    console.log('Выполняется SQL:', sql);
    console.log('Подставленные параметры:', params);

    const rows = [
      { id: 1, name: 'Тестовая запись' }
    ];
    const columnMeta = ['служебная информация о столбцах'];

    // mysql2 всегда возвращает массив [rows, columnMeta]
    return [rows, columnMeta];
  }
};

async function demo() {
  const requestedId = 1;

  // Безопасно передаём requestedId через знак ? и массив [requestedId]
  const queryResult = await fakeDb.query('SELECT * FROM items WHERE id = ?', [requestedId]);

  // Берём строки таблицы из нулевого элемента
  const rows = queryResult[0];
  console.log('Полученные строки (queryResult[0]):', rows);
}

demo();
