/**
 * Database-availability helpers.
 *
 * Only genuine "database unavailable" errors trigger fallbacks; programming
 * errors (TypeError, Prisma validation/constraint errors, etc.) are rethrown so
 * real bugs are not hidden. Credentials/hosts are never logged.
 */
import { Prisma } from "@prisma/client";

const DB_UNAVAILABLE_CODES = new Set([
  "P1000", // authentication failed
  "P1001", // can't reach database server
  "P1002", // database server timed out
  "P1003", // database does not exist
  "P1008", // operation timed out
  "P1010", // user access denied
  "P1011", // error opening TLS connection
  "P1017", // server closed the connection
  "P2021", // table does not exist (schema/DB unavailable)
  "P2022", // column does not exist
  "P2024", // connection pool timed out
]);

const MESSAGE_PATTERNS = [
  /authentication failed against database server/i,
  /can't reach database server/i,
  /server has closed the connection/i,
  /connection refused/i,
  /econnrefused|etimedout|enotfound/i,
  /too many connections/i,
  /connection pool/i,
  /timed out/i,
];

export function isDatabaseUnavailable(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientInitializationError) return true;
  if (error instanceof Prisma.PrismaClientKnownRequestError) return DB_UNAVAILABLE_CODES.has(error.code);
  if (error instanceof Prisma.PrismaClientUnknownRequestError) return true;
  const message = error instanceof Error ? error.message : "";
  return MESSAGE_PATTERNS.some((pattern) => pattern.test(message));
}

export function describeDbError(error: unknown): string {
  if (error instanceof Prisma.PrismaClientKnownRequestError) return `code ${error.code}`;
  if (error instanceof Prisma.PrismaClientInitializationError) {
    const code = (error as { errorCode?: string }).errorCode;
    return code ? `code ${code}` : error.name;
  }
  return error instanceof Error ? error.name : "unknown";
}

const lastLogged = new Map<string, number>();

/** Run a read; on a database-availability failure, return fallback content. */
export async function safeDbRead<T>(
  label: string,
  run: () => Promise<T>,
  fallback: () => T | Promise<T>,
): Promise<T> {
  try {
    return await run();
  } catch (error) {
    if (!isDatabaseUnavailable(error)) throw error;
    const now = Date.now();
    const prior = lastLogged.get(label) ?? 0;
    if (now - prior > 60_000) {
      lastLogged.set(label, now);
      console.error(`[catalog] database unavailable (${label}; ${describeDbError(error)}). Serving fallback content.`);
    }
    return await fallback();
  }
}
