import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import connectDB from "./src/config/db.js";
import sequelize from "./src/config/db.js";
import { errorHandler } from "./src/utils/errorHandler.js";
import AppRoute from './src/app.js'
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
// connectDB();
sequelize.sync()

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// serve uploaded images
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", AppRoute);

app.use(express.static(path.join(__dirname, "LittleLandAdmin")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "LittleLandAdmin/index.html"));
});

// SPA catch-all AFTER API routes, exclude /api paths
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "LittleLandAdmin/index.html"));
});

// Error Handler
app.use(errorHandler);

const PORT = process.env.ADMINPORT || 5344;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
