import { describe, it, expect } from "vitest";
import { getMongoUriDiagnostics, normalizeMongoUri } from "../src/config/mongoUri";

describe("MongoDB URI diagnostics", () => {
  it("parses a valid mongodb+srv URI with auth and query params", () => {
    const uri = "mongodb+srv://user:secret123@cluster0.example.net/mydb?appName=ceylonvolt&authSource=admin";
    const diagnostics = getMongoUriDiagnostics(uri);

    expect(diagnostics.protocol).toBe("mongodb+srv");
    expect(diagnostics.usernamePresent).toBe(true);
    expect(diagnostics.passwordPresent).toBe(true);
    expect(diagnostics.hostname).toBe("cluster0.example.net");
    expect(diagnostics.databaseName).toBe("mydb");
    expect(diagnostics.hasAuthSource).toBe(true);
    expect(diagnostics.hasAppName).toBe(true);
    expect(diagnostics.queryParamKeys).toEqual(["appName", "authSource"]);
    expect(diagnostics.warnings).toHaveLength(0);
  });

  it("flags missing authSource and missing database for URIs that omit them", () => {
    const uri = "mongodb+srv://user:pass@cluster0.example.net/?appName=ceylonvolt";
    const diagnostics = getMongoUriDiagnostics(uri);

    expect(diagnostics.hasAuthSource).toBe(false);
    expect(diagnostics.databaseName).toBeUndefined();
    expect(diagnostics.warnings).toEqual(
      expect.arrayContaining([
        "MongoDB URI does not specify a database name",
        "MongoDB URI does not specify authSource"
      ])
    );
  });

  it("normalizes surrounding quotes and whitespace", () => {
    const uri = "  'mongodb+srv://user:pass@cluster0.example.net/mydb?appName=ceylonvolt'  ";
    expect(normalizeMongoUri(uri)).toBe("mongodb+srv://user:pass@cluster0.example.net/mydb?appName=ceylonvolt");
  });

  it("flags missing authSource and missing database", () => {
    const uri = "mongodb+srv://user:pass@cluster0.example.net/?appName=ceylonvolt";
    const diagnostics = getMongoUriDiagnostics(uri);

    expect(diagnostics.hasAuthSource).toBe(false);
    expect(diagnostics.databaseName).toBeUndefined();
    expect(diagnostics.warnings).toContain("MongoDB URI does not specify a database name");
    expect(diagnostics.warnings).toContain("MongoDB URI does not specify authSource");
  });
});
