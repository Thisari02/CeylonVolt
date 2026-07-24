import { Router } from "express";
import { getHealthStatus } from "./health.controller";

const healthRouter = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: API liveness endpoint
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: Service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     status:
 *                       type: string
 *                       example: ok
 *                     service:
 *                       type: string
 *                       example: ceylonvolt-api
 *                     version:
 *                       type: string
 *                       example: v1
 *                     environment:
 *                       type: string
 *                       example: development
 *                     timestamp:
 *                       type: string
 *                       format: date-time
 *                     uptimeSeconds:
 *                       type: number
 *       500:
 *         description: Unexpected server error
 */
healthRouter.get("/", getHealthStatus);

export { healthRouter };
