import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "../shared/logger/logger";
import { configureDnsResolvers } from "./dns";
import {
  getMongoUriDiagnostics,
  getSafeMongoUriSummary,
  normalizeMongoUri,
  sanitizeErrorMessage
} from "./mongoUri";

let isDisconnecting = false;

export const connectDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState === mongoose.ConnectionStates.connected) {
    logger.info("MongoDB already connected");
    return;
  }

  if (!env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required to establish a database connection");
  }

  const normalizedUri = normalizeMongoUri(env.MONGODB_URI);
  const diagnostics = getMongoUriDiagnostics(env.MONGODB_URI);
  const uriSummary = getSafeMongoUriSummary(env.MONGODB_URI);

  logger.info(`MongoDB URI diagnostics: ${uriSummary}`);
  if (diagnostics.warnings.length > 0) {
    logger.warn(`MongoDB URI warnings: ${diagnostics.warnings.join("; ")}`);
  }

  try {
    // Ensure DNS fallback is configured before attempting SRV lookup
    configureDnsResolvers();

    logger.info(
      `Connecting to MongoDB target host=${diagnostics.hostname} database=${diagnostics.databaseName ?? "[none]"}`
    );

    await mongoose.connect(normalizedUri);
    logger.info("MongoDB connection established");
  } catch (error) {
    const err = error as Error & { code?: string | number };
    logger.error(
      `MongoDB connection failed: ${sanitizeErrorMessage(err.message)} (${err.name}${err.code ? `, code=${err.code}` : ""})`
    );
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  if (isDisconnecting) {
    return;
  }

  if (mongoose.connection.readyState === mongoose.ConnectionStates.disconnected) {
    logger.info("MongoDB already disconnected");
    return;
  }

  try {
    isDisconnecting = true;
    await mongoose.disconnect();
    logger.info("MongoDB connection closed");
  } catch (error) {
    logger.error(`Failed to close MongoDB connection: ${(error as Error).message}`);
    throw error;
  } finally {
    isDisconnecting = false;
  }
};
