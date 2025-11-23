// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB Connected");
//   } catch (error) {
//     console.error("❌ MongoDB Error:", error.message);
//     process.exit(1);
//   }
// };

// export default connectDB;


import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME || "Littleland",
  process.env.DB_USER || "root",
  process.env.DB_PASS || "root",
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false, // disable SQL logs in console
  }
);

try {
  await sequelize.authenticate();
  console.log("MySQL connected successfully!");
} catch (error) {
  console.error("Database connection failed:", error);
}

export default sequelize;


// Use createPool() instead of createConnection() — it automatically manages multiple DB connections efficiently.