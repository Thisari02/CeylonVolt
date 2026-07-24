process.env.NODE_ENV = "test";

import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../src/app";
import type { ApiSuccessResponse } from "../src/shared/types/api";
import type { HealthStatus } from "../src/modules/health/health.types";

describe("GET /api/v1/health", () => {
  it("returns service liveness payload", async () => {
    const response = await request(app).get("/api/v1/health");
    const body = response.body as ApiSuccessResponse<HealthStatus>;

    expect(response.status).toBe(200);
    expect(response.type).toMatch(/json/);
    expect(body.success).toBe(true);
    expect(body.data.service).toBe("ceylonvolt-api");
    expect(body.data.version).toBe("v1");
    expect(typeof body.data.uptimeSeconds).toBe("number");
    expect(new Date(body.data.timestamp).toISOString()).toBe(
      body.data.timestamp
    );
  });
});
