# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Phase 1 — Foundation (design system and UI primitives)

## Current Goal

- Implement `context/feature-specs/01-design-system.md`: shadcn/ui setup, UI primitives, `cn()` helper, dark theme alignment.

## Completed

- 01 Design System — shadcn/ui initialized (`base-nova` style, Base UI primitives, `components.json`); Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea added to `components/ui/` (unmodified); `lucide-react` installed; `lib/utils.ts` exports `cn()`; `app/globals.css` defines the dark-only Ghost AI tokens and maps shadcn variables onto them. Verified: `tsc`, `eslint`, and `next build` pass with all components imported; `cn()` resolves Tailwind conflicts; no light theme values in compiled CSS.

## In Progress

- None.

## Next Up

- Add the next planned feature unit here.

## Open Questions

- Add unresolved product or implementation questions here.

## Architecture Decisions

- `cn()` uses shadcn's `cn` package (drop-in replacement for clsx + tailwind-merge). `lib/utils.ts` re-exports it; generated shadcn components import from `cn` directly.
- Dark only: `<html>` always carries the `dark` class and `color-scheme: dark`. No light `:root` palette exists.
- Background tokens use Tailwind's `--background-color-*` namespace (`bg-base`, `bg-surface`, `bg-elevated`, `bg-subtle`) so `bg-base` doesn't collide with the `text-base` font-size utility.

## Session Notes

- Token utilities available: `bg-base|surface|elevated|subtle`, `text-copy-primary|secondary|muted|faint`, `border-surface-border`, `border-surface-border-subtle`, `text-brand`, `bg-accent-dim`, `bg-ai`, `text-ai-text`, `*-state-error|success|warning`, plus the standard shadcn tokens (`bg-primary` = cyan brand, `bg-card` = surface, `bg-popover` = elevated, etc.).
