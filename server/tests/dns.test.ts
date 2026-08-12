/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call */
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";

describe("configureDnsResolvers", () => {
  beforeEach(() => {
    process.env.NODE_ENV = "development";
    process.env.MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/test";
    vi.resetModules();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sets fallback when only loopback resolvers present", async () => {
    const getMock = vi.fn().mockReturnValue(["127.0.0.1"]);
    const setMock = vi.fn();

    const { configureDnsResolvers } = await import("../src/config/dns");
    configureDnsResolvers({ getServers: getMock, setServers: setMock } as any);

    expect(getMock).toHaveBeenCalled();
    expect(setMock).toHaveBeenCalledWith(["8.8.8.8", "1.1.1.1"]);
  });

  it("does not set fallback when non-loopback resolver present", async () => {
    const getMock = vi.fn().mockReturnValue(["8.8.8.8"]);
    const setMock = vi.fn();

    const { configureDnsResolvers } = await import("../src/config/dns");
    configureDnsResolvers({ getServers: getMock, setServers: setMock } as any);

    expect(getMock).toHaveBeenCalled();
    expect(setMock).not.toHaveBeenCalled();
  });
});
