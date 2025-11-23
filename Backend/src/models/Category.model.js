// import mongoose from "mongoose";

// // Nested schema definition for clarity; Subcategories will live in their own collection
// export const SubcategoryEmbeddedSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//   },
//   { _id: true }
// );

// const categorySchema = new mongoose.Schema(
//   {
//     age: {
//       type: String,
//       required: true,
//       trim: true,
//       // enum: ["0-2 years", "2-5 years", "5-8 years", "8-12 years","12-18 years"],
//       unique: true,
//     },
//     // Optional embedded snapshot of subcategories for quick reads if needed
//     // subcategories: { type: [SubcategoryEmbeddedSchema], default: [] },
//   },
//   { timestamps: true }
// );

// const Category = mongoose.model("Category", categorySchema);
// export default Category;


import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Category = sequelize.define("Category", {
  age: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    trim: true,
  },
}, {
  timestamps: true,
  tableName: "categories",
});

export default Category;
