import express from "express";
import {
  createSubcategory,
  getSubcategoriesByCategory,
  updateSubcategory,
  deleteSubcategory,
} from "../controllers/subcategory.controller.js";

const router = express.Router();

router.post("/", createSubcategory);
router.get("/category/:categoryId", getSubcategoriesByCategory);
router.put("/:id", updateSubcategory);
router.delete("/:id", deleteSubcategory);

export default router;
