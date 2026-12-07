import { config } from "dotenv";
import {
  defineConfig as ormConfig,
  postgres18,
  postgresDriver,
} from "@prisma/orm-postgres/config";
import { definePrismaConfig } from "prisma/config";

// Same precedence as Next.js: `.env.local` wins over `.env`.
config({ path: [".env.local", ".env"], quiet: true });

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./prisma/models/*.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    output: "./prisma",
    db: {
      connection: process.env["DATABASE_URL"]!,
    },
  }),
});
