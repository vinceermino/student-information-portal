import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

const students = [
  { firstName: "Vince", lastName: "Ermino" },
  { firstName: "Juan", lastName: "Perez" },
  { firstName: "Maria", lastName: "Garcia" },
  { firstName: "Luis", lastName: "Rodriguez" },
  { firstName: "Ana", lastName: "Santos" },
  { firstName: "Jose", lastName: "Reyes" },
  { firstName: "Carmen", lastName: "Cruz" },
  { firstName: "Miguel", lastName: "Bautista" },
  { firstName: "Sofia", lastName: "Villanueva" },
  { firstName: "Rafael", lastName: "Mendoza" },
  { firstName: "Isabella", lastName: "Torres" },
  { firstName: "Gabriel", lastName: "Ramos" },
  { firstName: "Camille", lastName: "Aquino" },
  { firstName: "Marco", lastName: "Dela Cruz" },
  { firstName: "Angela", lastName: "Navarro" },
  { firstName: "Paolo", lastName: "Castillo" },
  { firstName: "Bianca", lastName: "Fernandez" },
  { firstName: "Enrique", lastName: "Salazar" },
  { firstName: "Patricia", lastName: "Domingo" },
  { firstName: "Nathaniel", lastName: "Ocampo" },
].map((s, i) => ({
  ...s,
  studentId: `2026-${String(i + 1).padStart(4, "0")}`,
  email: `${s.firstName}.${s.lastName.replace(/\s+/g, "")}@ccdi.edu`.toLowerCase(),
}));

async function main() {
  const result = await prisma.student.createMany({
    data: students,
    skipDuplicates: true,
  });
  console.log(`Seeded ${result.count} students (${students.length - result.count} already existed).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
