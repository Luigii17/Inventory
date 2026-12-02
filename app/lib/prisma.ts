import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString =
  "postgresql://neondb_owner:npg_5C3lIhVGKWwq@ep-spring-sea-atdml89c-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require";

// Creamos el pool de conexiones usando pg
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Instanciamos Prisma pasando obligatoriamente el adapter requerido por la versión 7
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
