import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import { ErrorResponse } from "../utils/errorHandler.js";

export const createUser = async ({ name, email, password }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw new ErrorResponse("Email already registered", 409);

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  return user;
};

export const findUserByEmail = async (email) => {
  const user = await User.findOne({ where: { email } });
  return user;
};

export const verifyPassword = async (password, hashedPassword) => {
  return bcrypt.compare(password, hashedPassword);
};

export const getUserById = async (id) => {
  const user = await User.findByPk(id, { attributes: ["id", "name", "email"] });
  if (!user) throw new ErrorResponse("User not found", 404);
  return user;
};
