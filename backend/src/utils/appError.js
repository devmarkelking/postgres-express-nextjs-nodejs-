export class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";
  }
}

export const NotFoundError = (msg) => new AppError(404, msg);
export const BadRequestError = (msg) => new AppError(400, msg);
export const UnauthorizedError = (msg) => new AppError(401, msg);