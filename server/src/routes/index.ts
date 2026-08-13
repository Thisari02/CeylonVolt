import { Router } from "express";
import { healthRouter } from "../modules/health/health.routes";
import { authRouter } from "../modules/auth/auth.routes";
import { AppError } from "../shared/errors/AppError";
import { env } from "../config/env";

const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/auth", authRouter);

if (env.NODE_ENV === "test") {
  apiRouter.get("/test/error", () => {
    throw new AppError(400, "VALIDATION_ERROR", "The submitted request is invalid.");
  });
}

export { apiRouter };
