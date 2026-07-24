import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "../shared/logger/logger";

let isDisconnecting = false;

export const connectDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState === mongoose.ConnectionStates.connected) {
    logger.info("MongoDB already connected");
    return;
  }

  if (!env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required to establish a database connection");
  }

  try {
    await mongoose.connect(env.MONGODB_URI);
    logger.info("MongoDB connection established");
  } catch (error) {
    logger.error(`MongoDB connection failed: ${(error as Error).message}`);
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
