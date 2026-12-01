# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Phase 1 — Foundation (editor chrome)

## Current Goal

- Implement `context/feature-specs/02-editor.md`: editor navbar, floating project sidebar, dialog styling pattern.

## Completed

- 01 Design System — shadcn/ui initialized (`base-nova` style, Base UI primitives, `components.json`); Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea added to `components/ui/` (unmodified); `lucide-react` installed; `lib/utils.ts` exports `cn()`; `app/globals.css` defines the dark-only Ghost AI tokens and maps shadcn variables onto them. Verified: `tsc`, `eslint`, and `next build` pass with all components imported; `cn()` resolves Tailwind conflicts; no light theme values in compiled CSS.
- 02 Editor — `components/editor/editor-navbar.tsx` (fixed `h-14` bar, left/center/right sections, sidebar toggle with `PanelLeftOpen`/`PanelLeftClose`, `bg-base` + bottom border); `components/editor/project-sidebar.tsx` (floating overlay below the navbar, slides in from the left via `translate-x`, `isOpen`/`onClose` props, `inert` when closed, `Projects` header + close button, My Projects / Shared tabs with empty states, full-width `New Project` button with `Plus`); `components/editor/editor-dialog.tsx` (`EditorDialog` shell over shadcn Dialog: title, optional description, body, footer actions; `rounded-3xl`, `bg-elevated`, token borders). No actual dialogs built. Verified: `tsc`, `eslint`, and `next build` pass; token utilities present in compiled CSS.
- Editor layout — `components/editor/editor-shell.tsx` (client; owns sidebar open state, closed by default; navbar on top, floating sidebar, `main` canvas area filling the rest of the viewport) mounted by `app/editor/layout.tsx`; `app/editor/page.tsx` is an empty canvas placeholder. Verified: `/editor` builds and server-renders navbar, toggle, and sidebar (inert when closed).

## In Progress

- None.

## Next Up

- Add the next planned feature unit here. (The `New Project` button has no handler; `/editor` is a placeholder route until project routing is specified.)

## Open Questions

- Add unresolved product or implementation questions here.

## Architecture Decisions

- `cn()` uses shadcn's `cn` package (drop-in replacement for clsx + tailwind-merge). `lib/utils.ts` re-exports it; generated shadcn components import from `cn` directly.
- Editor chrome components (`EditorNavbar`, `ProjectSidebar`, `EditorDialog`) are directive-free and state-less; `EditorShell` (the only client component) owns sidebar open state and passes callbacks.
- Dialog styling lives in `components/editor/editor-dialog.tsx` via `className` overrides, so `components/ui/dialog.tsx` stays unmodified.
- Dark only: `<html>` always carries the `dark` class and `color-scheme: dark`. No light `:root` palette exists.
- Background tokens use Tailwind's `--background-color-*` namespace (`bg-base`, `bg-surface`, `bg-elevated`, `bg-subtle`) so `bg-base` doesn't collide with the `text-base` font-size utility.

## Session Notes

- Token utilities available: `bg-base|surface|elevated|subtle`, `text-copy-primary|secondary|muted|faint`, `border-surface-border`, `border-surface-border-subtle`, `text-brand`, `bg-accent-dim`, `bg-ai`, `text-ai-text`, `*-state-error|success|warning`, plus the standard shadcn tokens (`bg-primary` = cyan brand, `bg-card` = surface, `bg-popover` = elevated, etc.).
