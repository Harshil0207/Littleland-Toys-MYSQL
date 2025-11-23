import {
  createSubcategoryService,
  getSubcategoriesByCategoryService,
  updateSubcategoryService,
  deleteSubcategoryService,
} from "../services/subCategory.service.js";
import { ErrorResponse } from "../utils/errorHandler.js";

export const createSubcategory = async (req, res, next) => {
  try {
    const { categoryId, name } = req.body;
    if (!categoryId || !name) return next(new ErrorResponse("categoryId and name required", 400));

    const subcategory = await createSubcategoryService({ categoryId, name });
    res.status(201).json({ success: true, data: subcategory });
  } catch (err) {
    next(err);
  }
};

export const getSubcategoriesByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    if (!categoryId) return next(new ErrorResponse("categoryId required", 400));

    const subcategories = await getSubcategoriesByCategoryService(categoryId);
    res.json({ success: true, data: subcategories });
  } catch (err) {
    next(err);
  }
};

export const updateSubcategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    if (!name) return next(new ErrorResponse("name required", 400));

    const subcategory = await updateSubcategoryService(id, name);
    res.json({ success: true, data: subcategory });
  } catch (err) {
    next(err);
  }
};

export const deleteSubcategory = async (req, res, next) => {
  try {
    await deleteSubcategoryService(req.params.id);
    res.json({ success: true, message: "Subcategory deleted" });
  } catch (err) {
    next(err);
  }
};
