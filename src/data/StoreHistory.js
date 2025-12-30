import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const database_name = 'spam_detector.db';
const database_version = '1.0';
const database_displayname = 'Spam Detector DB';
const database_size = 200000;

let db;

export const initDB = async () => {
  if (db) return db;

  db = await SQLite.openDatabase(
    database_name,
    database_version,
    database_displayname,
    database_size
  );

  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      is_spam INTEGER,
      spam_probability REAL,
       reason TEXT,
      created_at TEXT
    );
  `);

  return db;
};

export const insertHistory = async (data) => {
  const database = await initDB();

  const {
    reason,
    is_spam,
    spam_probability
  } = data;

  const createdAt = new Date().toISOString();

  await database.executeSql(
    `INSERT INTO history (is_spam, spam_probability, reason, created_at)
     VALUES (?, ?, ?, ?)`,
    [
    is_spam ? 1 : 0,
      spam_probability,
      reason,
      createdAt
    ]
  );
};

export const getHistory = async () => {
  const database = await initDB();
  const results = await database.executeSql(
    `SELECT * FROM history ORDER BY id DESC`
  );

  const rows = results[0].rows;
  let history = [];

  for (let i = 0; i < rows.length; i++) {
    history.push(rows.item(i));
  }

  return history;
};

export const deleteHistory = async (id) => {
  const database = await initDB();
  const result = await database.executeSql(
    `DELETE FROM history WHERE id = ?`,[id]
  );
  if (result.rowsAffected > 0) {
    return { success: true, message: 'Item deleted' };
  } else {
    return { success: false, message: 'Item not found' };
  }
};
