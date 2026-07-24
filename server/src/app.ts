import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import { registerSwagger } from "./config/swagger";
import { errorHandler } from "./middlewares/errorHandler";
import { notFoundHandler } from "./middlewares/notFoundHandler";
import { requestLogger } from "./middlewares/requestLogger";
import { apiRouter } from "./routes";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: [env.CLIENT_URL]
  })
);
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.use("/api/v1", apiRouter);
registerSwagger(app);

app.use(notFoundHandler);
app.use(errorHandler);

export { app };
