import express from "express";
import categoryRoutes from "./routes/category.Routes.js";
import subcategoryRoutes from "./routes/subcategory.Routes.js";
import productRoutes from "./routes/product.Routes.js";
import authRoutes from "./routes/user.Routes.js";

const app = express.Router();

// Routes
app.use("/categories", categoryRoutes);
app.use("/subcategories", subcategoryRoutes);
app.use("/products", productRoutes);
app.use("/auth", authRoutes);
export default app;
// 43.251.72.119:2589 