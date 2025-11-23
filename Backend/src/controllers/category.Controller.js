import {
  createCategoryService,
  getCategoriesService,
  getCategoryByIdService,
} from "../services/category.service.js";
import { ErrorResponse } from "../utils/errorHandler.js";

export const createCategory = async (req, res, next) => {
  try {
    const { age } = req.body;
    if (!age) return next(new ErrorResponse("age is required", 400));

    const result = await createCategoryService({ age });
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const { age } = req.query;
    const filter = {};
    if (age) filter.age = age;

    const categories = await getCategoriesService(filter);
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const category = await getCategoryByIdService(req.params.id);
    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};
