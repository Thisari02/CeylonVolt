import { createLogger, format, transports } from "winston";
import { env } from "../../config/env";

const { combine, timestamp, errors, json, colorize, printf } = format;

const devFormat = combine(
  colorize(),
  timestamp(),
  errors({ stack: true }),
  printf(({ level, message, timestamp: ts, stack }) => {
    const safeMessage = typeof message === "string" ? message : JSON.stringify(message);
    const safeStack = typeof stack === "string" ? stack : undefined;
    const payload = safeStack ? `\n${safeStack}` : "";
    return `${String(ts)} [${String(level)}] ${safeMessage}${payload}`;
  })
);

const prodFormat = combine(timestamp(), errors({ stack: true }), json());

export const logger = createLogger({
  level: env.LOG_LEVEL,
  format: env.NODE_ENV === "production" ? prodFormat : devFormat,
  transports: [new transports.Console()],
  defaultMeta: {
    service: "ceylonvolt-api"
  }
});
