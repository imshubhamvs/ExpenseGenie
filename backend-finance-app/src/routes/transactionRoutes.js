import express from "express";
import {
  addTransaction,
  getAllTransactions,
  getTransaction,
  editTransaction,
  removeTransaction,
  addMultipleTransactions
} from "../controllers/transactionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addTransaction);
router.get("/", protect, getAllTransactions);
router.get("/:id", protect, getTransaction);
router.put("/:id", protect, editTransaction);
router.delete("/:id", protect, removeTransaction);
router.post("/add-multiple", protect, addMultipleTransactions);

export default router;
