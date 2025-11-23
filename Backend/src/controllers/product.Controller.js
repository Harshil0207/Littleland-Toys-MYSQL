import {
  createProductService,
  getProductsService,
  getProductByIdService,
  updateProductService,
  deleteProductService,
  transformImageUrls,
} from "../services/product.service.js";
import { ErrorResponse } from "../utils/errorHandler.js";

export const createProduct = async (req, res, next) => {
  try {
    const { categoryId, subcategoryId, title, description, price } = req.body;

    if (!categoryId || !subcategoryId || !title || !description || price == null)
      return next(new ErrorResponse("Missing required fields", 400));

    const images = Array.isArray(req.files)
      ? req.files.map((f) => `/uploads/products/${f.filename}`)
      : [];

    const product = await createProductService({
      categoryId,
      subcategoryId,
      title,
      description,
      price,
      images,
    });

    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const baseUrl = `${req.protocol}://${req.get("host")}`;

    const products = await getProductsService();

    const transformed = products.map((product) =>
      transformImageUrls(product.toJSON(), baseUrl)
    );

    res.json({ success: true, data: transformed });
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const product = await getProductByIdService(req.params.id);

    res.json({
      success: true,
      data: transformImageUrls(product.toJSON(), baseUrl),
    });
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const updates = req.body;

    // Handle images (existing + new)
    let newImages = [];
    let existingImages = [];

    if (Array.isArray(req.files) && req.files.length > 0) {
      newImages = req.files.map((f) => `/uploads/products/${f.filename}`);
    }

    if (req.body.existingImages) {
      existingImages = Array.isArray(req.body.existingImages)
        ? req.body.existingImages
        : [req.body.existingImages];
    }

    if (newImages.length > 0 || existingImages.length > 0) {
      updates.images = [...existingImages, ...newImages];
    }

    const updated = await updateProductService(req.params.id, updates);

    res.json({
      success: true,
      data: transformImageUrls(updated.toJSON(), baseUrl),
    });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    await deleteProductService(req.params.id);
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};
