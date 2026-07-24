import type { Request, Response } from "express";
import mongoose from "mongoose";
import { env } from "../../config/env";
import { createSuccessResponse, type ApiSuccessResponse } from "../../shared/types/api";
import type { HealthStatus } from "./health.types";

export const getHealthStatus = (
  _req: Request,
  res: Response<ApiSuccessResponse<HealthStatus>>
): void => {
  const databaseState =
    mongoose.connection.readyState === mongoose.ConnectionStates.connected
      ? "connected"
      : "disconnected";

  const healthPayload: HealthStatus = {
    status: "ok",
    service: "ceylonvolt-api",
    version: "v1",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database: databaseState
  };

  res.status(200).json(createSuccessResponse(healthPayload));
};
