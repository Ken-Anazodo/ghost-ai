# Prisma Schema And Data Layer

## Goal

Prisma is already installed. Add the project data models, Prisma client singleton, and first migration.

## Models

Create `prisma/models/project.prisma`.

Add `Project`:

- owner ID mapped to Clerk user
- name
- optional description
- status enum: `DRAFT`, `ARCHIVED`
- `canvasJsonPath` for future canvas blob storage
- timestamps
- indexes on owner ID and creation date

Add `ProjectCollaborator`:

- project relation with cascade delete
- collaborator email
- creation timestamp
- unique constraint on project/email
- indexes on email and project/date

Do not add extra fields unless required by Prisma.

## Prisma Client

Create `lib/prisma.ts` as a cached singleton.

Connect directly, based on `DATABASE_URL`:

- `postgres://` and `postgresql://` URLs use `@prisma/orm-postgres/runtime` (not `@prisma/adapter-pg`)
- `prisma+postgres://` URLs are rejected with an error; Accelerate is not supported

Cache the client on `global` in development for hot reloads.

## Migration

Run `npm run contract:emit` to emit the contract. See `prisma-8.md` for the commands that plan and apply the migration.

## Dependencies

Already installed:

- `prisma`
- `@prisma/orm-postgres`

## Check When Done

- schema has both models with correct relations and indexes
- `lib/prisma.ts` exports one cached Prisma instance
- migration runs successfully
- `npm run build` passes
