import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

// Generate JWT token
const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });

/**
 * @route POST /api/auth/register
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return next(new ErrorResponse("Missing fields", 400));

    // MySQL: find user by email (Sequelize)
    const existing = await User.findOne({ where: { email } });
    if (existing)
      return next(new ErrorResponse("Email already registered", 409));

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email, 
      password: hashed,
    });

    res.status(201).json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route POST /api/auth/login
 */
export const login = async (req, res, next) => {
  try {
    console.log("Login attempt:", req.body);

    const { email, password } = req.body;

    if (!email || !password)
      return next(new ErrorResponse("Missing fields", 400));

    // MySQL: find user by email
    const user = await User.findOne({ where: { email } });

    if (!user) return next(new ErrorResponse("Invalid credentials", 401));

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return next(new ErrorResponse("Invalid credentials", 401));

    const token = signToken({ sub: user.id });

    res.json({
      success: true,
      data: { token },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route POST /api/auth/logout
 */
export const logout = async (_req, res) => {
  res.json({ success: true, message: "Logged out" });
};

/**
 * @route GET /api/auth/me
 */
export const me = async (req, res, next) => {
  try {
    const userId = req.userId; // extracted from auth middleware

    // MySQL: find user by primary key
    const user = await User.findByPk(userId, {
      attributes: ["id", "name", "email"],
    });

    if (!user) return next(new ErrorResponse("Not found", 404));

    res.json({
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};
