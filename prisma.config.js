const fs = require("fs");
const path = require("path");

let databaseUrl = process.env.DATABASE_URL;
try {
  const envPath = path.resolve(__dirname, ".env");
  if (fs.existsSync(envPath)) {
    const envFile = fs.readFileSync(envPath, "utf8");
    const match = envFile.match(/^DATABASE_URL=["']?(.+?)["']?$/m);
    if (match) databaseUrl = match[1];
  }
} catch (e) {}

module.exports = {
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "npx tsx prisma/seed.ts",
  },
  datasource: {
    url: databaseUrl,
  },
};
