process.env.NODE_ENV = "test";

import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../src/app";
import type { ApiErrorResponse } from "../src/shared/types/api";

describe("unknown routes", () => {
  it("returns 404 with standard API error shape", async () => {
    const response = await request(app).get("/api/v1/unknown-route");
    const body = response.body as ApiErrorResponse;

    expect(response.status).toBe(404);
    expect(response.type).toMatch(/json/);
    expect(body.success).toBe(false);
    expect(body.error.code).toBe("ROUTE_NOT_FOUND");
    expect(body.error.message).toBe("The requested route was not found.");
  });
});
