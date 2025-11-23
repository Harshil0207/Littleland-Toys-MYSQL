// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema(
//   {
//     categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
//     subcategoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Subcategory", required: true },
//     title: { type: String, required: true, trim: true },
//     description: { type: String, required: true, trim: true },
//     price: { type: Number, required: true },
//     images: { type: [String], required: true, validate: (arr) => Array.isArray(arr) && arr.length > 0 },
//   },
//   { timestamps: true }
// );

// const Product = mongoose.model("Product", productSchema);
// export default Product;


import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Category from "./Category.model.js";
import Subcategory from "./Subcategory.model.js";

const Product = sequelize.define(
  "Product",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      trim: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      trim: true,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        isFloat: { msg: "Price must be a number" },
        min: 0,
      },
    },
    images: {
      type: DataTypes.JSON, // stores image array as JSON
      allowNull: false,
      validate: {
        notEmpty(value) {
          if (!Array.isArray(value) || value.length === 0) {
            throw new Error("At least one image is required");
          }
        },
      },
    },
  },
  {
    timestamps: true,
    tableName: "products",
  }
);

// Define relationships
Category.hasMany(Product, {
  foreignKey: "categoryId",
  as: "products",
  onDelete: "CASCADE",
});

Product.belongsTo(Category, {
  foreignKey: "categoryId",
  as: "category",
});

Subcategory.hasMany(Product, {
  foreignKey: "subcategoryId",
  as: "products",
  onDelete: "CASCADE",
});

Product.belongsTo(Subcategory, {
  foreignKey: "subcategoryId",
  as: "subcategory",
});

export default Product;
