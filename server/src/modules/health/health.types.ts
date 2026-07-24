export interface HealthStatus {
  status: "ok";
  service: "ceylonvolt-api";
  version: "v1";
  environment: "development" | "test" | "production";
  timestamp: string;
  uptimeSeconds: number;
  database?: "connected" | "disconnected";
}
