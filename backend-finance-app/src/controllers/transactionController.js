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

