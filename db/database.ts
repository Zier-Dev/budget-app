import * as SQLite from 'expo-sqlite';

export type Transaction = {
  id: number;
  type: 'income' | 'expense';
  amount: number;
  note: string;
  date: string;
};

const db = SQLite.openDatabaseSync('budget.db');

export const initDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      amount REAL NOT NULL,
      note TEXT,
      date TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS budget (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      amount REAL NOT NULL
    );
  `);
};

export const addActivity = (item: Omit<Transaction, 'id'>) => {
  db.runSync(
    `INSERT INTO transactions (type, amount, note, date) VALUES (?, ?, ?, ?)`,
    [item.type, item.amount, item.note, item.date]
  );
};

export const getActivities = (): Transaction[] => {
  return db.getAllSync(
    `SELECT * FROM transactions ORDER BY id DESC`
  ) as Transaction[];
};

export const clearActivities = () => {
  db.execSync(`
    DELETE FROM transactions;
    DELETE FROM sqlite_sequence WHERE name='transactions';
  `);
};

export const setBudget = (amount: number) => {
  db.runSync(
    `INSERT INTO budget (id, amount)
     VALUES (1, ?)
     ON CONFLICT(id) DO UPDATE SET amount = excluded.amount`,
    [amount]
  );
};

export const getBudget = (): number => {
  const result = db.getFirstSync(`SELECT amount FROM budget WHERE id = 1`) as any;
  return result?.amount ?? 0;
};