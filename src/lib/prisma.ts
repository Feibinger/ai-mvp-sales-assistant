import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const dbUrl = process.env.DATABASE_URL || "file:./prisma/dev.db";

  // Prisma 7 requires adapter. libsql adapter handles both:
  //  - file: URLs (local SQLite) and libsql:// URLs (Turso cloud)
  const adapterConfig: { url: string; authToken?: string } = { url: dbUrl };

  if (dbUrl.startsWith("libsql://")) {
    adapterConfig.authToken = process.env.TURSO_AUTH_TOKEN;
  }

  return new PrismaClient({
    adapter: new PrismaLibSql(adapterConfig),
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
