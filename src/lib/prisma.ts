import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is missing from .env");
}

// Reuse one PrismaClient across imports and hot reloads.
const cache = globalThis as unknown as { hospitalPrisma?: PrismaClient };
const prisma = cache.hospitalPrisma ?? new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});
if (process.env.NODE_ENV !== "production") {
  cache.hospitalPrisma = prisma;
}

export default prisma;
