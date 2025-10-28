import bcrypt from "bcryptjs";
import * as userModel from "../models/userModel.js";
import { AppError } from "../utils/appError.js";

export const loginUser = async ({ email, password }) => {
  const user = await userModel.findByEmail(email);
  if (!user) throw new AppError(401,"Invalid credentials");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new AppError(401,"Invalid credentials");

  delete user.password;
  return user;
};