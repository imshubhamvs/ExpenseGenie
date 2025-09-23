import pool from "../config/db.js";

export const createTransaction = async (
  userId,
  categoryId,
  type,
  amount,
  description,
  counterparty,
  date
) => {
  // console.log(counterparty);
  const [rows] = await pool.query(
    "INSERT INTO transactions (user_id, category_id, type ,amount, description, counterparty, transaction_date) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [userId, categoryId,type ,amount, description, counterparty, date]
  );
  return rows.insertId;
};

export const getTransactions = async (userId, filters = {}) => {
  let query = "SELECT * FROM transactions WHERE user_id = ?";
  let params = [userId];

  if (filters.category_id) {
    query += " AND category_id = ?";
    params.push(filters.category_id);
  }
  if (filters.month) {
    query += " AND MONTH(transaction_date) = ?";
    params.push(filters.month);
  }
  if (filters.year) {
    query += " AND YEAR(transaction_date) = ?";
    params.push(filters.year);
  }

  const [rows] = await pool.query(query, params);
  return rows;
};

export const getTransactionById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM transactions WHERE transaction_id = ?", [id]);
  return rows[0];
};

export const updateTransaction = async (
  id,
  categoryId,
  amount,
  description,
  counterparty,
  date
) => {
  await pool.query(
    "UPDATE transactions SET category_id = ?, amount = ?, description = ?, counterparty = ?, transaction_date = ? WHERE transaction_id = ?",
    [categoryId, amount, description, counterparty, date, id]
  );
};

export const deleteTransaction = async (id) => {
  await pool.query("DELETE FROM transactions WHERE transaction_id = ?", [id]);
};
