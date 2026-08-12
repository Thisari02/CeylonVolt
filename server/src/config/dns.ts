import dns from "node:dns";
import { logger } from "../shared/logger/logger";

const FALLBACK_RESOLVERS = ["8.8.8.8", "1.1.1.1"];

function extractHost(server: string): string {
  if (server.startsWith("[")) {
    const end = server.indexOf("]");
    return end > 0 ? server.slice(1, end) : server;
  }

  const lastColon = server.lastIndexOf(":");
  const hasSingleColon = server.indexOf(":") === lastColon;

  if (hasSingleColon && lastColon > 0) {
    return server.slice(0, lastColon);
  }

  return server;
}

function isLoopbackAddress(host: string): boolean {
  if (!host) return false;
  if (host === "::1") return true;
  if (host === "::ffff:127.0.0.1") return true;
  if (host.startsWith("::ffff:127.")) return true;
  if (host === "127.0.0.1") return true;
  if (host.startsWith("127.")) return true;
  return false;
}

export function configureDnsResolvers(dnsModule?: typeof dns): void {
  try {
    // Do not alter DNS in test runs
    if (process.env.NODE_ENV === "test") return;

    const dnsToUse = dnsModule ?? dns;

    const servers = dnsToUse.getServers() || [];

    const normalized = servers.map(extractHost).filter(Boolean);

    const onlyLoopback =
      normalized.length === 0 || normalized.every(isLoopbackAddress);

    if (onlyLoopback) {
      dnsToUse.setServers(FALLBACK_RESOLVERS);
      // Clear, minimal message to indicate fallback is in use
      logger.info("Using fallback DNS resolvers for MongoDB SRV lookup.");
    }
  } catch (err) {
    // Fail-safe: don't throw during startup for DNS helper
    // Log the error at debug level so developers can inspect if needed
    try {
      logger.debug(`DNS fallback configuration skipped: ${(err as Error).message}`);
    } catch {
      // ignore
    }
  }
}
