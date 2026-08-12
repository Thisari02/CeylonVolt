import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";

import { AppError } from "../shared/errors/AppError";

type ValidatedRequestData = {
  body?: unknown;
  query?: unknown;
  params?: unknown;
};

export const validate =
  (schema: ZodType<ValidatedRequestData>) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body as unknown,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      next(
        new AppError(
          400,
          "VALIDATION_ERROR",
          "The submitted request is invalid.",
          result.error.flatten(),
        ),
      );
      return;
    }

    if (result.data.body !== undefined) {
      req.body = result.data.body;
    }

    next();
  };