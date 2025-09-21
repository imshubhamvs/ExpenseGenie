// controllers/budgetPlanController.js
import {
  insertBudgetPlan,
  insertBudgetPlanMonth,
  getOrCreateCategory,
  insertBudgetPlanExpense,
} from "../models/budgetPlanModel.js";
import pool from "../config/db.js";
import dayjs from "dayjs";

function getMonthFromStart(startDate, offset) {
  return dayjs(startDate).add(offset - 1, "month").month() + 1; 
  // .month() gives 0-11, so +1
}


export async function saveBudgetPlan(req, res) {
  const userId =   req.user.id;
 // assume frontend sends userId
//   console.log(req.body);
  const { months, total_saved, goal, start_date, achieved } = req.body;

  if (!userId || !months) {
    return res.status(400).json({ error: "Missing userId or months" });
  }

  const connection = await (await import("../config/db.js")).default.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Save budget plan
    const planId = await insertBudgetPlan(userId, goal, total_saved, achieved, start_date);

    // 2. Save each month

    for (const m of months) {
          const actualMonth = getMonthFromStart(start_date, m.month);

      const monthId = await insertBudgetPlanMonth(
        planId,
        actualMonth,
        m.achieved,
        m.income,
        m.safety_buffer,
        m.planned_saving
      );

      // 3. Save essential expenses
      for (const exp of m.essential_expenses) {
        const categoryId = await getOrCreateCategory(userId, exp.category);
        await insertBudgetPlanExpense(monthId, categoryId, exp.amount);
      }

      // 4. Save adjusted non-essential expenses
      for (const exp of m.adjusted_non_essentials) {
        const categoryId = await getOrCreateCategory(userId, exp.category);
        await insertBudgetPlanExpense(monthId, categoryId, exp.amount);
      }
    }

    await connection.commit();
    res.json({ message: "Budget plan saved successfully", planId });
  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ error: "Failed to save budget plan" });
  } finally {
    connection.release();
  }
}

export async function getBudgetComparison(req, res) {
  const userId =   req.user.id;
  if (!userId) {    
    return res.status(400).json({ error: "Missing userId" });
  }

  try {
        const [planRows] = await pool.query(
      "SELECT id FROM budget_plans WHERE user_id = ? ORDER BY id DESC LIMIT 1",
      [userId]
    );

    if (planRows.length === 0) {
      return res.status(404).json({ error: "No budget plan found for this user" });
    }

    const planId = planRows[0].id;
    // 1. Fetch planned expenses
    const [plannedRows] = await pool.query(
      `SELECT bpm.id AS month_id, bpm.month_number, bpm.income, bpm.planned_saving, bpm.safety_buffer,
              c.name AS category, bpe.amount AS planned_amount
       FROM budget_plan_months bpm
       JOIN budget_plan_expenses bpe ON bpm.id = bpe.month_id
       JOIN categories c ON bpe.category_id = c.category_id
       WHERE bpm.plan_id = ? and bpm.plan_id IN (SELECT id FROM budget_plans WHERE user_id = ?)
       ORDER BY bpm.month_number`,
      [planId, userId]
    );
    // 2. Fetch actual expenses
    const [actualRows] = await pool.query(
      `SELECT MONTH(t.transaction_date) AS month_number,
              c.name AS category,
              SUM(t.amount) AS actual_amount
       FROM transactions t
       JOIN categories c ON t.category_id = c.category_id
       WHERE t.user_id = ? AND t.type = 'expense'
       GROUP BY month_number, c.name`,
      [userId]
    );

    // 3. Reshape data: month → categories
    const monthsMap = {};
    // console.log(plannedRows);
    const currentMonth = new Date().getMonth() + 1; // getMonth is 0-indexed
    // Map month_number to month_number + currentMonth - 1
    const filteredPlannedRows = plannedRows.map(r => ({
        ...r,
        month_number: ((r.month_number + 7) % 12) + 1 // Wrap around after December
    }));
    // console.log(filteredPlannedRows);



    for (const row of filteredPlannedRows) {
      if (!monthsMap[row.month_number]) {
        monthsMap[row.month_number] = {
          month: row.month_number,
          income: row.income,
          planned_saving: row.planned_saving,
          safety_buffer: row.safety_buffer,
          categories: {},
        };
      }
      monthsMap[row.month_number].categories[row.category] = {
        category: row.category,
        planned: Number(row.planned_amount),
        actual: 0,
      };
    }

    // 4. Merge actual expenses
    for (const row of actualRows) {
      if (!monthsMap[row.month_number]) continue;
      if (!monthsMap[row.month_number].categories[row.category]) {
        // category not in plan, add dynamically
        monthsMap[row.month_number].categories[row.category] = {
          category: row.category,
          planned: 0,
          actual: Number(row.actual_amount),
        };
      } else {
        monthsMap[row.month_number].categories[row.category].actual =
          Number(row.actual_amount);
      }
    }

    // 5. Format output
    const result = Object.values(monthsMap).map((m) => ({
      month: m.month,
      income: m.income,
      planned_saving: m.planned_saving,
      safety_buffer: m.safety_buffer,
      categories: Object.values(m.categories),
    }));

    res.json({ planId, comparison: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch budget comparison" });
  }
}