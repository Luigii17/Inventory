import { PrismaClient } from "@prisma/client";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString =
  "postgresql://neondb_owner:npg_UDE6Xzr0lVis@ep-spring-sea-atdml89c-pooler.c-9.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

// Solución: Le pasamos datasourceUrl explícitamente junto al adapter.
// Esto le dice a Prisma que use el adapter pero satisface la validación interna de la URL.
const prisma = new PrismaClient({
  adapter,
  datasourceUrl: connectionString,
});

async function main() {
  const demoUserId = "81fbddbf-371e-4172-b3fa-5cb0470a84a9";

  // Create sample products
  await prisma.product.createMany({
    data: Array.from({ length: 25 }).map((_, i) => ({
      userId: demoUserId,
      name: `Product ${i + 1}`,
      price: parseFloat((Math.random() * 90 + 10).toFixed(2)), // Convertimos a número por si tu esquema espera Float/Decimal
      quantity: Math.floor(Math.random() * 20),
      lowStockAt: 5,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 5)),
    })),
  });
  console.log("Seed data created successfully!");
  console.log(`Created 25 products for user ID: ${demoUserId}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
