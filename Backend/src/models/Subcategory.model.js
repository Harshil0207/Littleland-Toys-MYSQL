// import mongoose from "mongoose";

// const subcategorySchema = new mongoose.Schema(
//   {
//     categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
//     name: { type: String, required: true, trim: true },
//   },
//   { timestamps: true }
// );

// subcategorySchema.index({ categoryId: 1, name: 1 }, { unique: true });

// const Subcategory = mongoose.model("Subcategory", subcategorySchema);
// export default Subcategory;


import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Category from "./Category.model.js";

const Subcategory = sequelize.define(
  "Subcategory",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      trim: true,
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "categories",
        key: "id",
      },
      onDelete: "CASCADE",
    },
  },
  {
    timestamps: true,
    tableName: "subcategories",
  }
);

// Relations
Category.hasMany(Subcategory, {
  foreignKey: "categoryId",
  as: "subcategories",
  onDelete: "CASCADE",
});

Subcategory.belongsTo(Category, {
  foreignKey: "categoryId",
  as: "category",
});

export default Subcategory;
