import morgan from "morgan";
import { logger } from "../shared/logger/logger";

const stream = {
  write: (message: string): void => {
    logger.http(message.trim());
  }
};

export const requestLogger = morgan(
  ":method :url :status :res[content-length] - :response-time ms",
  { stream }
);
