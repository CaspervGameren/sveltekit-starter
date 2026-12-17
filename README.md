<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:1f1f1f,100:00db92&amp;height=220&amp;section=header&amp;text=CASPER%27S%20SVELTEKIT%20STARTER&amp;fontSize=34&amp;fontColor=f5f5f5&amp;animation=fadeIn&amp;fontAlignY=38&amp;desc=Less%20setup.%20More%20building.&amp;descAlignY=60&amp;descSize=18" alt="Casper's SvelteKit Starter — Less setup. More building." width="100%" />

  <p>A personal launchpad for building fast, polished websites.</p>

  <img src="https://img.shields.io/badge/SvelteKit-1f1f1f?style=for-the-badge&amp;logo=svelte&amp;logoColor=00db92" alt="SvelteKit" />
  <img src="https://img.shields.io/badge/TypeScript-1f1f1f?style=for-the-badge&amp;logo=typescript&amp;logoColor=00db92" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Bun-1f1f1f?style=for-the-badge&amp;logo=bun&amp;logoColor=00db92" alt="Bun" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-1f1f1f?style=for-the-badge&amp;logo=tailwindcss&amp;logoColor=00db92" alt="Tailwind CSS" />

  <br />
  <sub>Built to start clean. Made to make your own.</sub>
</div>

<br />

## Notice

Moving from ESlint to OXlint as soon as Svelte templates can be parsed!

## The idea

A reusable foundation for future projects: the essentials already wired up, a clean place to start, and room to make each site its own. Pick it up, make something good, repeat.

## Start building

Create a repository from this template on GitHub, then clone and enter your new repository. Inside its root folder:

```sh
# Install the project dependencies
bun install

# Install Chromium for Playwright and browser-based component tests
bunx playwright install chromium

# Start the development server
bun run dev
```

Open the local address printed in your terminal. To open it automatically:

```sh
bun run dev -- --open
```

Chromium is installed on your machine, not committed to the repository. You may already have the required browser version from another project; GitHub Actions needs it on its own runner. A Playwright upgrade may require a new browser version. On Linux CI, `bunx playwright install --with-deps chromium` also installs required system dependencies.

> **Heads-up:** the generated `bun run test:e2e` script runs `playwright install` without specifying Chromium, so it may download additional browsers. To run just the tests after installing Chromium, use `bunx playwright test`.

## The toolkit

| Tool | What it brings |
| :--- | :--- |
| [SvelteKit](https://svelte.dev/docs/kit) | Routing and the foundation of the application |
| [TypeScript](https://www.typescriptlang.org/docs/) | Types and useful editor feedback |
| [Tailwind CSS](https://tailwindcss.com/docs) | Utility classes for building the design |
| [Vitest](https://vitest.dev/guide/) | Unit and Svelte component tests |
| [Playwright](https://playwright.dev/docs/intro) | Browser-based end-to-end tests |
| [ESLint](https://eslint.org/docs/latest/) + [Prettier](https://prettier.io/docs/) | Code checks and consistent formatting |
| [Vite DevTools](https://devtools.vite.dev/guide/) | A closer look at development, builds and tests |

## Command centre

| Command | What it does |
| :--- | :--- |
| `bun run dev` | Start the development server |
| `bun run check` | Check Svelte and TypeScript |
| `bun run lint` | Check formatting and lint rules |
| `bun run format` | Format project files |
| `bun run test:unit` | Run Vitest in watch mode |
| `bun run test:e2e` | Install Playwright browsers and run end-to-end tests |
| `bun run test` | Run Vitest once, then end-to-end tests |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the production build locally |

The generated `test` script currently calls `npm` internally; invoking it with `bun run test` doesn't change those internal commands. Update the script if you want to use Bun throughout.

## Testing notes

Vitest is set up for unit and Svelte component tests. Playwright is set up for end-to-end tests matching `*.e2e.ts` or `*.e2e.js`. The generated Playwright configuration builds the app and starts a preview server for the tests.

The starter was created without Playwright demo tests, so add your own end-to-end test before expecting a test run to find one.

## Personal palette

The README takes its colours from my brand: electric mint `hsl(160, 100%, 43%)`, black `hsl(0, 0%, 12%)`, and off-white `hsl(0, 0%, 96%)`. Source Sans 3 is my preferred font, although GitHub controls how README text is rendered. The palette here does not automatically configure the app's Tailwind theme.

## Pull requests

A pull request template is included at `.github/PULL_REQUEST_TEMPLATE.md`. It prompts contributors to describe what changed, why, how it was tested and, where useful, provide screenshots. Adapt it to suit your project or team.

## Commit messages

Use the Conventional Commits style to keep the project history easy to scan:

```text
type: short description
```

| Type | When to use it |
| :--- | :--- |
| `feat` | Add functionality |
| `fix` | Fix a bug |
| `docs` | Change documentation |
| `style` | Format code without changing its behaviour |
| `refactor` | Restructure code without changing its intended behaviour |
| `test` | Add or update tests |
| `chore` | Maintain tooling or dependencies |

For example: `docs: add pull request template` or `test: add homepage navigation test`. Choose a concise description that explains the change; agree on any extra conventions with your team.

## Roadmap

A working plan for the starter. Items are intentionally unchecked until their progress is reviewed.

### Foundation

- [ ] Create a clean, replaceable starter homepage.
- [ ] Review the existing example unit, component and end-to-end tests.
- [ ] Make the Playwright homepage test work against the preview server.
- [ ] Make test and server scripts consistent with the chosen Bun workflow.
- [ ] Clarify browser installation and test file conventions in the README.

### Discoverability

- [ ] Build a configurable sitemap using the starter's public page URLs.
- [ ] Decide how sitemap generation works for server and static deployments.
- [ ] Add a sitemap reference to robots.txt and explain how to configure it.
- [ ] Document project-specific metadata, the site URL and indexing settings.

### Automation and collaboration

- [ ] Run checks and tests on pull requests using GitHub Actions.
- [ ] Save useful Playwright diagnostics when browser tests fail.
- [ ] Review and commit the pull request template.
- [ ] Consider automated dependency update pull requests.
- [ ] Choose a licence and document contribution expectations.

### Before v1

- [ ] Create a fresh project from the template and follow the setup instructions.
- [ ] Verify development, checks, tests, build and the sitemap in that project.
- [ ] Review documentation and prepare release notes.

Future ideas can be added as the starter develops; not every project needs every feature.

## Ready to ship?

Run `bun run check`, `bun run lint` and the relevant tests, then build with `bun run build`. This starter uses SvelteKit's automatic adapter; depending on your hosting provider, you may need a different [adapter](https://svelte.dev/docs/kit/adapters).

---

<div align="center">
  <sub>Made for the ideas that haven't been built yet.</sub>
  <br />
  <strong>Now go make something.</strong>
  <img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:00db92,100:1f1f1f&amp;height=100&amp;section=footer" alt="" width="100%" />
</div>
