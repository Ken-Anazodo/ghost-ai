import { prisma } from "@/lib/prisma";

type Transaction = Parameters<Parameters<typeof prisma.transaction>[0]>[0];

export function withProjectLifecycleLock<T>(
  id: string,
  operation: (tx: Transaction) => Promise<T>,
): Promise<T> {
  // Reads after waiting for the lock must see the previous transaction's commit.
  return prisma.transaction(
    async (tx) => {
      // UUID casting gives both routes the same key regardless of letter case.
      await tx.execute(
        tx.raw.sql`SELECT pg_advisory_xact_lock(hashtextextended('project:' || ${id}::uuid::text, 0))`
          .affectedCount()
          .build(),
      );
      return operation(tx);
    },
    { isolationLevel: "ReadCommitted" },
  );
}
