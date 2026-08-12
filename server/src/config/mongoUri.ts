export interface MongoUriDiagnostics {
  protocol: string;
  usernamePresent: boolean;
  passwordPresent: boolean;
  hostname: string;
  databaseName?: string;
  queryParamKeys: string[];
  hasAuthSource: boolean;
  hasAppName: boolean;
  looksLikePlaceholder: boolean;
  warnings: string[];
}

const PLACEHOLDER_PATTERN =
  /<[^>]+>|YOUR_DATABASE_USERNAME|YOUR_DATABASE_PASSWORD|DB_USERNAME|DB_PASSWORD/i;

function stripSurroundingQuotes(raw: string): string {
  const trimmed = raw.trim();

  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }

  return trimmed;
}

export function normalizeMongoUri(rawUri: string): string {
  return stripSurroundingQuotes(rawUri);
}

export function getMongoUriDiagnostics(
  rawUri: string,
): MongoUriDiagnostics {
  const normalized = normalizeMongoUri(rawUri);
  const warnings: string[] = [];

  if (normalized !== rawUri) {
    warnings.push(
      "URI contained surrounding quotes or leading/trailing whitespace",
    );
  }

  if (normalized.includes("??") || normalized.includes("&&")) {
    warnings.push("URI contains duplicate query separators");
  }

  let parsed: URL;

  try {
    parsed = new URL(normalized);
  } catch {
    throw new Error("Invalid MongoDB URI format");
  }

  const protocol = parsed.protocol.replace(/:$/, "");

  const databaseName =
    parsed.pathname.replace(/^\//, "").trim() || undefined;

  const usernamePresent = parsed.username.length > 0;
  const passwordPresent = parsed.password.length > 0;

  const hasAuthSource = parsed.searchParams.has("authSource");
  const hasAppName = parsed.searchParams.has("appName");

  const queryParamKeys = Array.from(parsed.searchParams.keys());

  const credentialsLookLikePlaceholder =
    PLACEHOLDER_PATTERN.test(parsed.username) ||
    PLACEHOLDER_PATTERN.test(parsed.password);

  if (protocol !== "mongodb" && protocol !== "mongodb+srv") {
    warnings.push(`Unsupported URI protocol: ${protocol}`);
  }

  if (!usernamePresent) {
    warnings.push("MongoDB URI is missing a username");
  }

  if (!passwordPresent) {
    warnings.push("MongoDB URI is missing a password");
  }

  if (!parsed.hostname) {
    warnings.push("MongoDB URI is missing a hostname");
  }

  if (!databaseName) {
    warnings.push(
      "MongoDB URI does not specify an application database name",
    );
  }

  if (credentialsLookLikePlaceholder) {
    warnings.push(
      "MongoDB URI credentials appear to contain placeholder values",
    );
  }

  // authSource may legitimately be omitted for Atlas SRV URIs.
  // Record its presence for diagnostics, but don't treat absence as an error.

  return {
    protocol,
    usernamePresent,
    passwordPresent,
    hostname: parsed.hostname,
    databaseName,
    queryParamKeys,
    hasAuthSource,
    hasAppName,
    looksLikePlaceholder: credentialsLookLikePlaceholder,
    warnings,
  };
}

export function getSafeMongoUriSummary(rawUri: string): string {
  const diagnostics = getMongoUriDiagnostics(rawUri);

  return [
    `protocol=${diagnostics.protocol}`,
    `hostname=${diagnostics.hostname}`,
    `database=${diagnostics.databaseName ?? "[none]"}`,
    `queryParams=[${diagnostics.queryParamKeys.join(",")}]`,
    `authSource=${diagnostics.hasAuthSource}`,
    `appName=${diagnostics.hasAppName}`,
    `credentialsPresent=${
      diagnostics.usernamePresent && diagnostics.passwordPresent
    }`,
    `credentialsPlaceholder=${diagnostics.looksLikePlaceholder}`,
  ].join(", ");
}

export function sanitizeErrorMessage(message: string): string {
  return message.replace(
    /mongodb(\+srv)?:\/\/[^@]+@/gi,
    "mongodb$1://[REDACTED]@",
  );
}