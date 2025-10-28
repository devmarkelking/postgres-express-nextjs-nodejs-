import { AppError } from "../utils/appError.js";
export const errorHandlers = (err, req, res, next) => {
  console.error("Error caught:", err);

  // Define default values
  const status = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  // Handle known AppError instances
  if (err instanceof AppError) {
    return res.status(status).json({
      status: false,
      message: err.message,
    });
  }

  // Handle Joi validation errors
  if (err.isJoi) {
    return res.status(400).json({
      success: false,
      message: err.details[0].message,
    });
  }

  res.status(status).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,  // Show stack only in development
  });
};