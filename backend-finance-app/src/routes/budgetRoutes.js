// routes/budgetPlanRoutes.js
import express from "express";
import { saveBudgetPlan, getBudgetComparison } from "../controllers/budgetPlanController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// POST /budget-plans
router.post("/budget-plans", protect,saveBudgetPlan);
router.get("/get-budget", protect, getBudgetComparison);

export default router;
