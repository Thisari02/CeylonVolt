import path from "node:path";
import dotenv from "dotenv";
import { z } from "zod";

const serverRoot = path.resolve(__dirname, "..", "..");
const envFiles = [
  path.resolve(serverRoot, ".env"),
  path.resolve(process.cwd(), ".env"),
  path.resolve(serverRoot, ".env.local"),
  path.resolve(process.cwd(), ".env.local")
];

for (const envFile of envFiles) {
  dotenv.config({ path: envFile });
}

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    PORT: z.coerce.number().int().positive().default(5000),
    MONGODB_URI: z.string().min(1).optional(),
    CLIENT_URL: z.string().url().default("http://localhost:5173"),
    LOG_LEVEL: z
      .enum(["error", "warn", "info", "http", "verbose", "debug", "silly"])
      .default("info")
  })
  .superRefine((values, ctx) => {
    if (values.NODE_ENV !== "test" && !values.MONGODB_URI) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["MONGODB_URI"],
        message: "MONGODB_URI is required outside test environment"
      });
    }
  });

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const formattedErrors = parsedEnv.error.issues
    .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
    .join("; ");

  throw new Error(`Environment validation failed: ${formattedErrors}`);
}

export const env = parsedEnv.data;
