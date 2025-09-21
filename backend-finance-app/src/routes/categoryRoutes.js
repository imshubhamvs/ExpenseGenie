import express from "express";
import {
  addCategory,
  getCategories,
  editCategory,
  removeCategory,
} from "../controllers/categoryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addCategory);
router.get("/", protect, getCategories);
router.put("/:id", protect, editCategory);
router.delete("/:id", protect, removeCategory);

export default router;
