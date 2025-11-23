import { Router } from "express";
import { register, login, logout, me } from "../controllers/user.Controller.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/register", protect, register);
router.post("/login",  login);
router.post("/logout", logout);
router.get("/me", protect, me);

export default router;


