import type { Express } from "express";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.3",
    info: {
      title: "CeylonVolt API",
      version: "1.0.0",
      description:
        "REST API for the CeylonVolt electricity monitoring and bill-management platform."
    },
    servers: [
      {
        url: "http://localhost:5000/api/v1",
        description: "Local development server"
      }
    ]
  },
  apis: ["src/modules/**/*.routes.ts"]
});

export const registerSwagger = (app: Express): void => {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
