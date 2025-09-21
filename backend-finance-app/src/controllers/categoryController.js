import {
  createCategory,
  getCategoriesByUser,
  updateCategory,
  deleteCategory,
} from "../models/Category.js";

export const addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const id = await createCategory(req.user.id, name);
    res.status(201).json({ categoryId: id });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await getCategoriesByUser(req.user.id);
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const editCategory = async (req, res) => {
  try {
    const { name } = req.body;
    await updateCategory(req.params.id, name);
    res.json({ message: "Category updated" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const removeCategory = async (req, res) => {
  try {
    await deleteCategory(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
