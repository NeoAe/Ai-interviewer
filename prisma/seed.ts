import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL environment variable is missing.");
  process.exit(1);
}

const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Starting database seeding...");

  const skillsData = [
    // Frontend
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "CSS & Tailwind", category: "Frontend" },
    { name: "State Management", category: "Frontend" },
    // Backend
    { name: "Node.js", category: "Backend" },
    { name: "PostgreSQL", category: "Backend" },
    { name: "API Design", category: "Backend" },
    { name: "System Design", category: "Backend" },
    // Soft Skills / Behavioral
    { name: "Communication", category: "Behavioral" },
    { name: "Problem Solving", category: "Behavioral" },
    { name: "STAR Method", category: "Behavioral" },
    { name: "Leadership", category: "Behavioral" },
  ];

  console.log("Upserting core skill tags...");
  for (const skill of skillsData) {
    const upserted = await prisma.skill.upsert({
      where: { name: skill.name },
      update: { category: skill.category },
      create: { name: skill.name, category: skill.category },
    });
    console.log(` - ${upserted.name} [${upserted.category}]`);
  }

  console.log("🌱 Seed complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error occurred:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
