import { PrismaClient } from "@prisma/client";

/**
 * Reusable Prisma client.
 *
 * In development Next.js hot-reloads modules, which would otherwise create a new
 * PrismaClient (and database connection pool) on every reload. Caching the
 * instance on `globalThis` keeps a single client. In production a fresh client
 * per process is correct.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
