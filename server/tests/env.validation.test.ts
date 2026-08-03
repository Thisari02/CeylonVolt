import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

const originalCwd = process.cwd();
const originalNodeEnv = process.env.NODE_ENV;
const originalMongoUri = process.env.MONGODB_URI;

afterEach(() => {
  process.chdir(originalCwd);
  if (originalNodeEnv === undefined) {
    delete process.env.NODE_ENV;
  } else {
    process.env.NODE_ENV = originalNodeEnv;
  }

  if (originalMongoUri === undefined) {
    delete process.env.MONGODB_URI;
  } else {
    process.env.MONGODB_URI = originalMongoUri;
  }

  vi.resetModules();
});

describe("environment validation", () => {
  it("loads MONGODB_URI from the server .env file even when the process starts from the workspace root", async () => {
    process.env.NODE_ENV = "development";
    delete process.env.MONGODB_URI;
    process.chdir(path.resolve(__dirname, "..", ".."));

    const envModule = (await import("../src/config/env")) as typeof import("../src/config/env");

    expect(envModule.env.MONGODB_URI).toBeDefined();
    expect(envModule.env.MONGODB_URI).toMatch(/^mongodb/);
  });
});
