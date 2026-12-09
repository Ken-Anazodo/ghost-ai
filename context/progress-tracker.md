# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Phase 3 — Projects

## Current Goal

- 07 Wire Editor Home is complete. Next unit not yet chosen.

## Completed

- 01 Design System — shadcn/ui initialized (`base-nova` style, Base UI primitives, `components.json`); Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea added to `components/ui/` (unmodified); `lucide-react` installed; `lib/utils.ts` exports `cn()`; `app/globals.css` defines the dark-only Ghost AI tokens and maps shadcn variables onto them. Verified: `tsc`, `eslint`, and `next build` pass with all components imported; `cn()` resolves Tailwind conflicts; no light theme values in compiled CSS.
- 02 Editor — `components/editor/editor-navbar.tsx` (fixed `h-14` bar, left/center/right sections, sidebar toggle with `PanelLeftOpen`/`PanelLeftClose`, `bg-base` + bottom border); `components/editor/project-sidebar.tsx` (floating overlay below the navbar, slides in from the left via `translate-x`, `isOpen`/`onClose` props, `inert` when closed, `Projects` header + close button, My Projects / Shared tabs with empty states, full-width `New Project` button with `Plus`); `components/editor/editor-dialog.tsx` (`EditorDialog` shell over shadcn Dialog: title, optional description, body, footer actions; `rounded-3xl`, `bg-elevated`, token borders). No actual dialogs built. Verified: `tsc`, `eslint`, and `next build` pass; token utilities present in compiled CSS.
- Editor layout — `components/editor/editor-shell.tsx` (client; owns sidebar open state, closed by default; navbar on top, floating sidebar, `main` canvas area filling the rest of the viewport) mounted by `app/editor/layout.tsx`; `app/editor/page.tsx` is an empty canvas placeholder. Verified: `/editor` builds and server-renders navbar, toggle, and sidebar (inert when closed).
- 03 Auth — `@clerk/ui` installed; `ClerkProvider` (inside `<body>`) in `app/layout.tsx` with appearance from `lib/clerk-appearance.ts` (Clerk `dark` theme + variables mapped to `globals.css` tokens via `var(--…)`); `proxy.ts` at root runs `clerkMiddleware` and calls `auth.protect()` for every path except `NEXT_PUBLIC_CLERK_SIGN_IN_URL` / `NEXT_PUBLIC_CLERK_SIGN_UP_URL` (and their sub-paths); `app/(auth)/layout.tsx` 50/50 two-panel layout on `lg+` (form only below): left panel tinted with `--accent-ai` mixed into `--bg-surface`, brand logo tile, headline, intro, three icon + title + description features, footer; Clerk type scaled via `fontSize: 1rem` and Geist set for body/buttons/mono; `app/(auth)/sign-in/[[...sign-in]]` and `sign-up/[[...sign-up]]` render `<SignIn />` / `<SignUp />` in `<Suspense>`; `/` redirects signed-in users to `/editor` and others to sign-in; `UserButton` in the editor navbar right section. Verified: `npm run build`, `tsc`, `eslint` pass; signed out, `/`, `/editor`, and `/api/*` return 307 to `/sign-in`, while `/sign-in` and `/sign-up` return 200. Signed-in redirect to `/editor` not yet exercised in a browser.
- 04 Project Dialogs & Editor Home — `/editor` renders `components/editor/editor-home.tsx` (heading, description, `New Project`); `components/editor/project-dialogs.tsx` (Create with live slug preview, Rename prefilled and auto-focused with Enter to submit, Delete with destructive confirm only); `hooks/use-project-dialogs.ts` (dialog, form, loading state); sidebar lists mock projects from `lib/mock-projects.ts` with rename/delete on owned projects only; below `md` a scrim closes the sidebar on outside tap. Confirming a dialog only closes it: no data changes. Verified: `tsc`, `eslint`, `next build` pass; flows exercised in headless Chrome on a temporary public page (since removed), not on `/editor` signed in.
- 05 Prisma Schema And Data Layer — `Project` and `ProjectCollaborator` in `prisma/models/project.prisma`; `lib/prisma.ts` exports a cached `prisma` client; first migration `migrations/app/20261207T1208_init` applied to the `DATABASE_URL` database in `.env.local`. Sample `User`/`Post` scaffold in `src/prisma/` removed. Verified: `prisma db verify` and `migration status` clean; a rolled-back transaction confirmed create, duplicate-email rejection, and cascade delete; `tsc`, `eslint`, `npm run build` pass. Nothing in the app imports the client yet.
- 06 Project APIs — `GET`/`POST /api/projects` and `PATCH`/`DELETE /api/projects/[projectId]` (`app/api/projects/`), backend only. Shared helpers: `lib/api-response.ts` (`errorResponse`, `getUserId`) and `lib/project-access.ts` (name parsing, UUID check, owner check). Clerk user ID is `ownerId`; create defaults a missing/blank name to `Untitled Project` (max 100 chars) and lets the schema generate the UUIDv7 id; list returns only the caller's projects, newest first. Responses: `401` unauthenticated, `403` non-owner, `404` missing or malformed id, `400` bad body or name, `201` create, `204` delete. Verified: `tsc`, `eslint`, `npm run build` pass; signed-out requests to all four methods return `401` on a running build. Not exercised signed in (403/404/success paths are untested against the database). UI is not wired.
- 07 Wire Editor Home — `lib/projects.ts` (`getUserProjects`: owned by `ownerId`, shared via `ProjectCollaborator.email` matching the Clerk user's verified emails only); `app/editor/layout.tsx` is now an async server component (inside `<Suspense>`) that fetches both lists and passes them to `EditorShell` → `ProjectSidebar` (`ownedProjects`/`sharedProjects`). `hooks/use-project-actions.ts` replaces `use-project-dialogs.ts`: create (`POST /api/projects`, then `router.push` to `/editor/[id]`), rename (`PATCH`, refresh), delete (`DELETE`, redirect to `/editor` if the active workspace, else refresh); API errors show in the dialog. Create dialog shows the room ID: a client-generated UUID that `POST /api/projects` saves as the project `id`. Placeholder `app/editor/[projectId]/page.tsx` added so navigation doesn't 404. `lib/mock-projects.ts` removed. Verified: `tsc`, `eslint`, `npm run build` pass; not exercised signed in against the database.

## In Progress

- None.

## Next Up

- Add the next planned feature unit here. Sidebar project items are not links yet; the workspace page is a placeholder.

## Open Questions

- 04 does not say whether confirming a dialog should update the in-memory mock list. Currently it does not.
- 05 sets no default for `Project.status`, so every create must pass it. Should it default to `DRAFT`?
- 06 spec does not say which status new projects get. The create route passes `DRAFT` (resolves the 05 question for now).
- `@prisma/adapter-pg` (a Prisma 7 package) is still in `package.json` and unused. Remove it?

- Spec 07 said the editor home page fetches the data; it is fetched in `app/editor/layout.tsx` because the sidebar lives in the shell.

## Architecture Decisions

- `cn()` uses shadcn's `cn` package (drop-in replacement for clsx + tailwind-merge). `lib/utils.ts` re-exports it; generated shadcn components import from `cn` directly.
- Editor chrome components (`EditorNavbar`, `ProjectSidebar`, `EditorDialog`) are directive-free and state-less; `EditorShell` (the only client component) owns sidebar open state and passes callbacks.
- Dialog styling lives in `components/editor/editor-dialog.tsx` via `className` overrides, so `components/ui/dialog.tsx` stays unmodified.
- Dark only: `<html>` always carries the `dark` class and `color-scheme: dark`. No light `:root` palette exists.
- Route protection lives in `proxy.ts` (Next.js 16 name for middleware) using a plain path check inside `clerkMiddleware`, not `createRouteMatcher` (deprecated in `@clerk/nextjs` 7). Public paths come only from the Clerk sign-in/sign-up URL env vars; `proxy.ts` throws at startup if they are missing.
- `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up` were added to `.env.local` (Clerk's standard names; approved by the user, 2026-12-01). Any other environment needs them too.
- Auth screen layout was restyled (2026-12-02) to match a user-supplied reference screenshot; this supersedes the spec's "text-only list / no feature cards" wording. Clerk's `socialButtonsVariant: blockButton` had no effect at provider or component level (social buttons stay side by side); left as default.
- Under `cacheComponents: true`, anything reading auth (`auth()`, `<SignIn />`, `<SignUp />`) renders inside `<Suspense>`.
- Background tokens use Tailwind's `--background-color-*` namespace (`bg-base`, `bg-surface`, `bg-elevated`, `bg-subtle`) so `bg-base` doesn't collide with the `text-base` font-size utility.
- `EditorShell` owns the project dialogs (`useProjectDialogs`) and exposes them to editor pages through `ProjectDialogsContext`, so the editor home and sidebar open the same dialogs.
- Prisma 8 (release candidate), chosen by the user on 2026-12-07 over Prisma 7; spec 05 was updated to match on 2026-12-08. No Accelerate: `lib/prisma.ts` rejects `prisma+postgres://` URLs and connects directly (Prisma 8's built-in `pg` driver, not `@prisma/adapter-pg`). The client is cached on `global` outside production.
- Schema changes: edit `prisma/models/*.prisma`, `npm run contract:emit`, `npx prisma migration plan --name <slug>`, `npx prisma db migrate`. The CLI loads `.env.local` then `.env`. Emitted artefacts and `migrations/` are committed.
- The `ProjectCollaborator.project` relation uses `index: false`: the composite unique and `(projectId, createdAt)` indexes already cover `projectId`.
- `proxy.ts` no longer calls `auth.protect()` for `/api/*` (it redirected to sign-in instead of answering 401). API handlers must call `getUserId()` themselves and return 401; pages stay protected by default (2026-12-09).
- Ownership failures: `checkProjectOwner` reads the project first (404 if missing, 403 if another owner's), then the write is also filtered by `ownerId`.

- Project ID = Liveblocks room ID = workspace URL segment. The create dialog generates it (`crypto.randomUUID()`) and `POST /api/projects` accepts it as an optional `id` (`400` if not a UUID, `409` if another user owns it; an owner retrying their own id gets `200` with the existing project, unchanged); without one the schema's UUIDv7 applies. A deleted project's ID is retired in `DeletedProject` (written in the delete transaction) and `POST` answers `410` for it. This replaces spec 07's "slugify the name to create the room ID" (2026-12-09).

<!-- coderabbit-ai-generated:v1 -->

<!-- coderabbit-ai-generated-section:v1:8406b259ea44a4da1d279d85741ab634cd23d0bbdda7a9ef7b649fded79efa19 -->

- Project creation with a supplied UUID and deletion use the same PostgreSQL transaction lock. The live project and retirement checks run under that lock.

<!-- /coderabbit-ai-generated:v1 -->

## Session Notes

- Token utilities available: `bg-base|surface|elevated|subtle`, `text-copy-primary|secondary|muted|faint`, `border-surface-border`, `border-surface-border-subtle`, `text-brand`, `bg-accent-dim`, `bg-ai`, `text-ai-text`, `*-state-error|success|warning`, plus the standard shadcn tokens (`bg-primary` = cyan brand, `bg-card` = surface, `bg-popover` = elevated, etc.).
