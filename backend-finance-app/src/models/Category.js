import pool from "../config/db.js";

export const createCategory = async (userId, name) => {
  const [rows] = await pool.query(
    "INSERT INTO categories (user_id, name) VALUES (?, ?)",
    [userId, name]
  );
  return rows.insertId;
};

export const getCategoriesByUser = async (userId) => {
  const [rows] = await pool.query("SELECT * FROM categories WHERE user_id = ?", [userId]);
  return rows;
};

export const updateCategory = async (id, name) => {
  await pool.query("UPDATE categories SET name = ? WHERE category_id = ?", [
    name,
    id,
  ]);
};

export const deleteCategory = async (id) => {
  await pool.query("DELETE FROM categories WHERE category_id = ?", [id]);
};
