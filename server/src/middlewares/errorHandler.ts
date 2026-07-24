import type { NextFunction, Request, Response } from "express";
import { AppError } from "../shared/errors/AppError";
import { logger } from "../shared/logger/logger";
import type { ApiErrorResponse } from "../shared/types/api";

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response<ApiErrorResponse>,
  _next: NextFunction
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.errorCode,
        message: err.message,
        ...(err.details ? { details: err.details } : {})
      }
    });
    return;
  }

  const unknownError = err as Error;
  logger.error(`Unhandled application error: ${unknownError?.message ?? "Unknown error"}`);

  res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected error occurred."
    }
  });
};
