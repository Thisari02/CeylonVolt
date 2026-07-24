import type { NextFunction, Request, Response } from "express";
import { logger } from "../shared/logger/logger";
import type { ApiErrorResponse } from "../shared/types/api";

export const notFoundHandler = (
  req: Request,
  res: Response<ApiErrorResponse>,
  _next: NextFunction
): void => {
  logger.warn(`Route not found: ${req.method} ${req.originalUrl}`);

  res.status(404).json({
    success: false,
    error: {
      code: "ROUTE_NOT_FOUND",
      message: "The requested route was not found."
    }
  });
};
