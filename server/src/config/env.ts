import path from "node:path";

import dotenv from "dotenv";
import { z } from "zod";

// Always resolve env files relative to the server folder,
// not relative to whichever folder the terminal was opened from.
const serverRoot = path.resolve(__dirname, "..", "..");

// Preserve NODE_ENV that may already have been set by:
// - Vitest
// - Render
// - CI/CD
// - the operating system
const runtimeNodeEnv = process.env.NODE_ENV;

// Load the normal local environment file.
dotenv.config({
  path: path.resolve(serverRoot, ".env"),
  override: true,
  quiet: true,
});

// .env.local can override values from .env when it exists.
dotenv.config({
  path: path.resolve(serverRoot, ".env.local"),
  override: true,
  quiet: true,
});

// Do not allow .env files to accidentally replace a runtime NODE_ENV.
if (runtimeNodeEnv !== undefined) {
  process.env.NODE_ENV = runtimeNodeEnv;
}

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),

    PORT: z.coerce.number().int().positive().default(5000),

    MONGODB_URI: z
      .string()
      .trim()
      .min(1, "MONGODB_URI cannot be empty")
      .optional(),

    CLIENT_URL: z
      .string()
      .url("CLIENT_URL must be a valid URL")
      .default("http://localhost:5173"),

    LOG_LEVEL: z
      .enum([
        "error",
        "warn",
        "info",
        "http",
        "verbose",
        "debug",
        "silly",
      ])
      .default("info"),

    JWT_SECRET: z
      .string()
      .trim()
      .min(32, "JWT_SECRET must contain at least 32 characters"),

    JWT_EXPIRES_IN: z
      .string()
      .trim()
      .min(1, "JWT_EXPIRES_IN cannot be empty")
      .default("1d"),
  })
  .superRefine((values, ctx) => {
    if (values.NODE_ENV !== "test" && !values.MONGODB_URI) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["MONGODB_URI"],
        message: "MONGODB_URI is required outside test environment",
      });
    }
  });

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const formattedErrors = parsedEnv.error.issues
    .map(
      (issue) =>
        `${issue.path.join(".") || "env"}: ${issue.message}`,
    )
    .join("; ");

  throw new Error(
    `Environment validation failed: ${formattedErrors}`,
  );
}

export const env = parsedEnv.data;