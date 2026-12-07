import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";

import type { Contract } from "@/prisma/contract.d";
import contractJson from "@/prisma/contract.json" with { type: "json" };

const contract = contractFromJson<Contract>(contractJson);

function createPrismaClient() {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  // Prisma 8 has no Accelerate client; it only connects over the Postgres protocol.
  if (url.startsWith("prisma+postgres://")) {
    throw new Error(
      "DATABASE_URL must be a direct postgres:// or postgresql:// URL, not prisma+postgres://",
    );
  }

  return postgres({ contract, url });
}

const globalForPrisma = globalThis as unknown as {
  prisma?: ReturnType<typeof createPrismaClient>;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
