// models/budgetPlanModel.js
import pool from "../config/db.js";

// insert into budget_plans
export async function insertBudgetPlan(userId, goal, totalSaved, achieved, start_date) {
  const [result] = await pool.query(
    `INSERT INTO budget_plans (user_id, goal, total_saved, achieved, start_date) VALUES (?, ?, ?, ?, ?)`,
    [userId, goal, totalSaved, achieved ? 1 : 0, start_date]
  );
  return result.insertId;
}

// insert into budget_plan_months
export async function insertBudgetPlanMonth(planId, monthNumber, achieved, income, safetyBuffer, plannedSaving) {
  const [result] = await pool.query(
    `INSERT INTO budget_plan_months (plan_id, month_number, achieved, income, safety_buffer, planned_saving) VALUES (?, ?, ?, ?, ?, ?)`,
    [planId, monthNumber, achieved ? 1 : 0, income, safetyBuffer, plannedSaving]
  );
  return result.insertId;
}

// get or create category (to prevent duplicate category names per user)
export async function getOrCreateCategory(userId, categoryName) {
  // Check if category exists
  const [rows] = await pool.query(
    `SELECT category_id FROM categories WHERE user_id = ? AND name = ? LIMIT 1`,
    [userId, categoryName]
  );
  if (rows.length > 0) return rows[0].category_id;

  // Insert if not found
  const [result] = await pool.query(
    `INSERT INTO categories (user_id, name) VALUES (?, ?)`,
    [userId, categoryName]
  );
  return result.insertId;
}

// insert into budget_plan_expenses
export async function insertBudgetPlanExpense(monthId, categoryId, amount) {
  await pool.query(
    `INSERT INTO budget_plan_expenses (month_id, category_id, amount) VALUES (?, ?, ?)`,
    [monthId, categoryId, amount]
  );
}
