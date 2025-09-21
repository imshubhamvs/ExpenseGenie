import express from "express";
import {
  addTransaction,
  getAllTransactions,
  getTransaction,
  editTransaction,
  removeTransaction,
} from "../controllers/transactionController.js";
import { protect } from "../middleware/authMiddleware.js";
import { extractText } from "../controllers/ocrController.js";

const router = express.Router();

router.post("/", protect, addTransaction);
router.get("/", protect, getAllTransactions);
router.get("/:id", protect, getTransaction);
router.put("/:id", protect, editTransaction);
router.delete("/:id", protect, removeTransaction);

router.post("/extract-text", protect, extractText);

export default router;
