import Subcategory from "../models/Subcategory.model.js";
import Category from "../models/Category.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

export const createSubcategoryService = async ({ categoryId, name }) => {
  const category = await Category.findByPk(categoryId);
  if (!category) throw new ErrorResponse("Category not found", 404);

  const existing = await Subcategory.findOne({ where: { name, categoryId } });
  if (existing) throw new ErrorResponse("Subcategory already exists for this category", 409);

  return await Subcategory.create({ name, categoryId });
};

export const getSubcategoriesByCategoryService = async (categoryId) => {
  const subcategories = await Subcategory.findAll({
    where: { categoryId },
    order: [["name", "ASC"]],
  });
  return subcategories;
};

export const updateSubcategoryService = async (id, name) => {
  const subcategory = await Subcategory.findByPk(id);
  if (!subcategory) throw new ErrorResponse("Subcategory not found", 404);

  await subcategory.update({ name });
  return subcategory;
};

export const deleteSubcategoryService = async (id) => {
  const deleted = await Subcategory.destroy({ where: { id } });
  if (!deleted) throw new ErrorResponse("Subcategory not found", 404);
  return true;
};
