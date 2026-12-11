# AGENTS.md

This is a reusable SvelteKit starter built with TypeScript, Bun, and Tailwind CSS. Keep it small and easy to customize.

## Working in this repo

- Use Bun for dependency changes. Keep `bun.lock` in sync.
- Prefer Svelte 5 runes in new components. Follow the existing structure.
- Keep changes scoped to the task. Don't add dependencies or pick a deployment platform unless the task calls for it.
- Use Vitest for unit and component tests. Use Playwright for browser flows.

## Verify changes

Run `bun run check`, `bun run lint`, and the tests relevant to the change. Run `bun run build` when changing app or build configuration. Say which checks you couldn't run.

## Code Review Rules

- Flag changes that make a fresh project created from this template require undocumented setup.
- Flag changes that make a hosting provider mandatory or introduce a dependency on Casper's personal projects.
