import Product from "../models/Product.model.js";
import Category from "../models/Category.model.js";
import Subcategory from "../models/Subcategory.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

// Helper: Transform relative image paths → full URLs
export const transformImageUrls = (product, baseUrl) => {
  if (product.images && Array.isArray(product.images)) {
    product.images = product.images.map((img) => {
      if (img.startsWith("http://") || img.startsWith("https://")) {
        return img;
      }
      return `${baseUrl}${img.startsWith("/") ? img : "/uploads/products/" + img}`;
    });
  }
  return product;
};

// Create a product
export const createProductService = async ({ categoryId, subcategoryId, title, description, price, images }) => {
  const category = await Category.findByPk(categoryId);
  if (!category) throw new ErrorResponse("Category not found", 404);

  // ensure subcategory belongs to the given category (use a single query to avoid FK name/type issues)
  const subcategory = await Subcategory.findOne({ where: { id: subcategoryId, categoryId } });
  if (!subcategory) throw new ErrorResponse("Subcategory invalid for category", 400);

  return await Product.create({ categoryId, subcategoryId, title, description, price, images });
};

// Get all products
export const getProductsService = async () => {
  return await Product.findAll({
    include: [
      { model: Category, as: "category", attributes: ["id", "age"] },
      { model: Subcategory, as: "subcategory", attributes: ["id", "name"] },
    ],
    order: [["createdAt", "DESC"]],
  });
};

// Get product by ID
export const getProductByIdService = async (id) => {
  const product = await Product.findByPk(id, {
    include: [
      { model: Category, as: "category", attributes: ["id", "age"] },
      { model: Subcategory, as: "subcategory", attributes: ["id", "name"] },
    ],
  });

  if (!product) throw new ErrorResponse("Product not found", 404);

  return product;
};

// Update product
export const updateProductService = async (id, updates) => {
  const product = await Product.findByPk(id);
  if (!product) throw new ErrorResponse("Product not found", 404);

  await product.update(updates);
  return product;
};

// Delete product
export const deleteProductService = async (id) => {
  const deleted = await Product.destroy({ where: { id } });
  if (!deleted) throw new ErrorResponse("Product not found", 404);
  return true;
};
