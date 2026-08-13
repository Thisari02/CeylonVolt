process.env.NODE_ENV = "test";

import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../src/app";
import type { ApiErrorResponse } from "../src/shared/types/api";

describe("error handler", () => {
  it("handles AppError responses safely", async () => {
    const response = await request(app).get("/api/v1/test/error");
    const body = response.body as ApiErrorResponse;

    expect(response.status).toBe(400);
    expect(response.type).toMatch(/json/);
    expect(body.success).toBe(false);
    expect(body.error.code).toBe("VALIDATION_ERROR");
    expect(body.error.message).toBe("The submitted request is invalid.");
    expect((body.error as Record<string, unknown>).stack).toBeUndefined();
  });
});
