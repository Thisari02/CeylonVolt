import { createServer } from "node:http";
import { app } from "./app";
import { connectDatabase, disconnectDatabase } from "./config/database";
import { env } from "./config/env";
import { logger } from "./shared/logger/logger";

const server = createServer(app);
let isShuttingDown = false;

const shutdown = (signal: NodeJS.Signals): void => {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;
  logger.info(`Received ${signal}. Starting graceful shutdown.`);

  server.close((closeError?: Error) => {
    if (closeError) {
      logger.error(`HTTP server close error: ${closeError.message}`);
    } else {
      logger.info("HTTP server closed");
    }

    void disconnectDatabase()
      .then(() => {
        logger.info("Graceful shutdown complete");
        process.exit(closeError ? 1 : 0);
      })
      .catch((error: unknown) => {
        logger.error(`Shutdown failure: ${(error as Error).message}`);
        process.exit(1);
      });
  });
};

const bootstrap = async (): Promise<void> => {
  try {
    if (env.NODE_ENV !== "test") {
      await connectDatabase();
    } else {
      logger.warn("Skipping database connection because NODE_ENV=test");
    }

    server.listen(env.PORT, () => {
      logger.info(
        `CeylonVolt API listening on port ${env.PORT} in ${env.NODE_ENV} mode`
      );
    });
  } catch (error) {
    logger.error(`Startup failure: ${(error as Error).message}`);
    process.exit(1);
  }
};

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

void bootstrap();
