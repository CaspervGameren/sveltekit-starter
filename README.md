<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:00d49a,100:ff3e00&amp;height=220&amp;section=header&amp;text=SVELTEKIT%20STARTER&amp;fontSize=48&amp;fontColor=ffffff&amp;animation=fadeIn&amp;fontAlignY=38&amp;desc=Less%20setup.%20More%20building.&amp;descAlignY=60&amp;descSize=18" alt="SvelteKit Starter — Less setup. More building." width="100%" />

  <p>A personal launchpad for building fast, polished websites.</p>

  <img src="https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&amp;logo=svelte&amp;logoColor=white" alt="SvelteKit" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Bun-171717?style=for-the-badge&amp;logo=bun&amp;logoColor=white" alt="Bun" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&amp;logo=tailwindcss&amp;logoColor=white" alt="Tailwind CSS" />

  <br />
  <sub>Built to start clean. Made to make your own.</sub>
</div>

<br />

## ✦ The idea

A reusable foundation for future projects: the essentials already wired up, a clean place to start, and room to make each site its own. Pick it up, make something good, repeat.

## ⚡ Start building

Create a repository from this template on GitHub, clone your new repository, then run:

```sh
bun install
bun run dev
```

Open the local address printed in your terminal. To open it automatically:

```sh
bun run dev -- --open
```

> **First time running browser tests?** Install Playwright's browser binaries with `bunx playwright install`. The generated end-to-end test script also runs the Playwright installer before the tests.

## ◈ The toolkit

| Tool                                                                              | What it brings                                 |
| :-------------------------------------------------------------------------------- | :--------------------------------------------- |
| [SvelteKit](https://svelte.dev/docs/kit)                                          | Routing and the foundation of the application  |
| [TypeScript](https://www.typescriptlang.org/docs/)                                | Types and useful editor feedback               |
| [Tailwind CSS](https://tailwindcss.com/docs)                                      | Utility classes for building the design        |
| [Vitest](https://vitest.dev/guide/)                                               | Unit and Svelte component tests                |
| [Playwright](https://playwright.dev/docs/intro)                                   | Browser-based end-to-end tests                 |
| [ESLint](https://eslint.org/docs/latest/) + [Prettier](https://prettier.io/docs/) | Code checks and consistent formatting          |
| [Vite DevTools](https://devtools.vite.dev/guide/)                                 | A closer look at development, builds and tests |

## ⌘ Command centre

| Command             | What it does                                         |
| :------------------ | :--------------------------------------------------- |
| `bun run dev`       | Start the development server                         |
| `bun run check`     | Check Svelte and TypeScript                          |
| `bun run lint`      | Check formatting and lint rules                      |
| `bun run format`    | Format project files                                 |
| `bun run test:unit` | Run Vitest in watch mode                             |
| `bun run test:e2e`  | Install Playwright browsers and run end-to-end tests |
| `bun run test`      | Run unit tests once, then end-to-end tests           |
| `bun run build`     | Create a production build                            |
| `bun run preview`   | Preview the production build locally                 |

The generated `test` script currently calls `npm` internally; invoking it with `bun run test` doesn't change those internal commands. Update the script if you want to use Bun throughout.

## 🧪 Testing notes

Vitest is set up for unit and Svelte component tests. Playwright is set up for end-to-end tests matching `*.e2e.ts` or `*.e2e.js`. The generated Playwright configuration builds the app and starts a preview server for the tests.

The starter was created without Playwright demo tests, so add your own end-to-end test before expecting a test run to find one.

## 🚀 Ready to ship?

Run `bun run check`, `bun run lint` and the relevant tests, then build with `bun run build`. This starter uses SvelteKit's automatic adapter; depending on your hosting provider, you may need a different [adapter](https://svelte.dev/docs/kit/adapters).

---

<div align="center">
  <sub>Made for the ideas that haven't been built yet.</sub>
  <br />
  <strong>Now go make something.</strong> ✦
  <img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:ff3e00,100:00d49a&amp;height=100&amp;section=footer" alt="" width="100%" />
</div>
