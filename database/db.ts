import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('todolist.db');

export const initDatabase = () => {
  db.execSync(`
        CREATE TABLE IF NOT EXISTS tasks(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        date TEXT,
        time TEXT
        );`);
};

export const addTask = (name: string, description: string, date: string | null, time: string | null) => {
  const result = db.runSync(
    'INSERT INTO tasks(name, description,date, time) VALUES(?,?,?,?)',
    [name, description, date || '', time || '']
  );
  return result.lastInsertRowId
};

export const getAllTasks = () => {
  return db.getAllSync('SELECT * FROM tasks ORDER BY id DESC');
};

export const deleteTask = (id: number) => {
  db.runSync('DELETE FROM tasks WHERE id = ?', [id]);
};