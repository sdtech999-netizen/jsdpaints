import { prisma } from "@/lib/server/prisma";
import { isDatabaseUnavailable } from "@/lib/catalog/errors";

/**
 * Lightweight read-only DB reachability check for the admin shell.
 * Returns false only for genuine database-availability errors; other errors
 * (programming/schema bugs) are rethrown so they are not hidden.
 */
export async function isDatabaseReachable(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    if (isDatabaseUnavailable(error)) return false;
    throw error;
  }
}
