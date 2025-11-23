import Category from "../models/Category.model.js";
import Subcategory from "../models/Subcategory.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

export const createCategoryService = async ({ age }) => {
  // Check if already exists
  const existing = await Category.findOne({ where: { age } });
  if (existing) throw new ErrorResponse("Category already exists", 409);

  const category = await Category.create({ age });

  // Optionally create default subcategories
  const defaultSubs = ["Books", "Toys"];
  const subcategories = await Promise.all(
    defaultSubs.map((name) => Subcategory.create({ name, categoryId: category.id }))
  );

  return { category, subcategories };
};

export const getCategoriesService = async (filter = {}) => {
  const categories = await Category.findAll({
    where: filter,
    include: [{ model: Subcategory, as: "subcategories", attributes: ["id", "name"] }],
    order: [["age", "ASC"]],
  });

  return categories;
};

export const getCategoryByIdService = async (id) => {
  const category = await Category.findByPk(id, {
    include: [{ model: Subcategory, as: "subcategories", attributes: ["id", "name"] }],
  });
  if (!category) throw new ErrorResponse("Category not found", 404);
  return category;
};
