import { PrismaClient } from "@/app/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? "";

  if (url.startsWith("prisma")) {
    // Accelerate — no adapter needed, the driver is built into the URL protocol
    return new PrismaClient({} as any);
  }

  // Direct connection via @prisma/adapter-pg
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pg = require("pg");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { PrismaPg } = require("@prisma/adapter-pg");

  let connectionString = url;
  if (connectionString.includes("sslmode=require") && !connectionString.includes("uselibpqcompat")) {
    connectionString += connectionString.includes("?") ? "&uselibpqcompat=true" : "?uselibpqcompat=true";
  }

  const pool = new pg.Pool({ 
    connectionString,
    max: process.env.NODE_ENV === "development" ? 2 : 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 30000,
  });

  // Catch idle connection errors to prevent them from crashing the Node process
  pool.on("error", (err: Error) => {
    console.error("Prisma Postgres pool error (safely ignored):", err.message);
  });

  const adapter = new PrismaPg(pool);

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
