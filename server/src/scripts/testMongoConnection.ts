import mongoose from "mongoose";
import path from "node:path";
import dotenv from "dotenv";
import { configureDnsResolvers } from "../config/dns";
import { normalizeMongoUri, getMongoUriDiagnostics, sanitizeErrorMessage } from "../config/mongoUri";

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

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not defined in environment variables.");
  process.exit(1);
}

const normalizedUri = normalizeMongoUri(uri);
const diagnostics = getMongoUriDiagnostics(uri);

console.log("MongoDB URI diagnostics:");
console.log(` protocol=${diagnostics.protocol}`);
console.log(` hostname=${diagnostics.hostname}`);
console.log(` database=${diagnostics.databaseName ?? "[none]"}`);
console.log(` queryParams=${JSON.stringify(diagnostics.queryParamKeys)}`);
console.log(` authSource=${diagnostics.hasAuthSource}`);
console.log(` appName=${diagnostics.hasAppName}`);
console.log(` credentialsPresent=${diagnostics.usernamePresent && diagnostics.passwordPresent}`);
console.log(` credentialsPlaceholder=${diagnostics.looksLikePlaceholder}`);
if (diagnostics.warnings.length > 0) {
  console.warn(`MongoDB URI warnings: ${diagnostics.warnings.join("; ")}`);
}

configureDnsResolvers();

mongoose
  .connect(normalizedUri)
  .then(() => {
    console.info("MongoDB connection test succeeded.");
    return mongoose.disconnect();
  })
  .then(() => {
    process.exit(0);
  })
  .catch((error: unknown) => {
    const err = error as Error & { code?: string | number };
    console.error(`MongoDB connection test failed: ${sanitizeErrorMessage(err.message)} (${err.name}${err.code ? `, code=${err.code}` : ""})`);
    process.exit(1);
  });
