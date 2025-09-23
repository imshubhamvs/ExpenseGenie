import {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
} from "../models/Transaction.js";
import pool from "../config/db.js";
export const addTransaction = async (req, res) => {
  try {
    const { type,counterparty ,amount,category, description, transaction_date} = req.body;
    
    // 1. Check if category exists for this user
    const [existing] = await pool.query(
      "SELECT category_id FROM categories WHERE user_id = ? AND name = ? LIMIT 1",
      [req.user.id, category]
    );
    let categoryId;
    if (existing.length > 0) {
      categoryId = existing[0].category_id;
    } else {
      // 2. Insert new category
      const [insertCat] = await pool.query(
        "INSERT INTO categories (user_id, name) VALUES (?, ?)",
        [req.user.id, category]
      );
      categoryId = insertCat.insertId;
    }
    // console.log(type);
    // 3. Insert transaction
    const id = await createTransaction(
      req.user.id,
      categoryId,
      type,
      amount,
      description,
      counterparty || null,
      transaction_date
    );

    res.status(201).json({ transactionId: id, categoryId });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getAllTransactions = async (req, res) => {
  try {
    const filters = {
      category_id: req.query.category_id,
      month: req.query.month,
      year: req.query.year,
    };
    const transactions = await getTransactions(req.user.id, filters);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getTransaction = async (req, res) => {
  try {
    const transaction = await getTransactionById(req.params.id);
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const editTransaction = async (req, res) => {
  try {
    const { category_id, amount,counterparty, description,  transaction_date } = req.body;

    await updateTransaction(req.params.id, category_id, counterparty,amount, description,  transaction_date);
    res.json({  });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const removeTransaction = async (req, res) => {
  try {
    await deleteTransaction(req.params.id);
    res.json({ message: "Transaction deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};



//bulk insert
export const addMultipleTransactions = async (req, res) => {
  try {
    const { transactions } = req.body; 
    // transactions = [ { type, counterparty, amount, category, description, transaction_date }, ... ]

    if (!transactions || transactions.length === 0) {
      return res.status(400).json({ message: "No transactions provided" });
    }

    const insertedIds = [];

    for (let t of transactions) {
      // 1. Ensure category exists
      const [existing] = await pool.query(
        "SELECT category_id FROM categories WHERE user_id = ? AND name = ? LIMIT 1",
        [req.user.id, t.category]
      );

      let categoryId;
      if (existing.length > 0) {
        categoryId = existing[0].category_id;
      } else {
        const [insertCat] = await pool.query(
          "INSERT INTO categories (user_id, name) VALUES (?, ?)",
          [req.user.id, t.category]
        );
        categoryId = insertCat.insertId;
      }

      // 2. Insert transaction
      const [rows] = await pool.query(
        "INSERT INTO transactions (user_id, category_id, type, amount, description, counterparty, transaction_date) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [
          req.user.id,
          categoryId,
          t.type,
          t.amount,
          t.description,
          t.counterparty || null,
          t.transaction_date,
        ]
      );

      insertedIds.push(rows.insertId);
    }

    res.status(201).json({ message: "Transactions added", insertedIds });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
