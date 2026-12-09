#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/5f0df428c702b7e95ee1dc54674f5e7bfc8e917d9068f536ba165cc9b7287f49/contract';
import endContract from '../../snapshots/5f0df428c702b7e95ee1dc54674f5e7bfc8e917d9068f536ba165cc9b7287f49/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/aecb07ba924b8e448b5173e307746f14afb42dfd5071e870354c3f2335feddbf/contract';
import startContract from '../../snapshots/aecb07ba924b8e448b5173e307746f14afb42dfd5071e870354c3f2335feddbf/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'DeletedProject',
        columns: [
          col('deletedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
