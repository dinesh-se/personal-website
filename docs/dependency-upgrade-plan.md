# Dependency upgrade plan

Versions and peer ranges read from the npm registry on 2026-12-05. Re-check before each phase.
One PR per phase, in order. Rollback for any phase: revert its squash commit.

## Phase 1: minor and patch updates (low risk)

| Package                                         | From             | To              |
| ----------------------------------------------- | ---------------- | --------------- |
| react, react-dom                                | 19.2.8           | 19.3.1          |
| @types/react / @types/react-dom                 | 19.2.18 / 19.2.7 | 19.3.3 / 19.3.0 |
| react-social-icons                              | 6.26.0           | 6.27.0          |
| @playwright/test                                | 1.63.0           | 1.65.2          |
| @axe-core/cli, axe-core                         | 4.13.0           | 4.14.1          |
| postcss                                         | 8.5.28           | 8.5.34          |
| autoprefixer                                    | 10.5.5           | 10.7.1          |
| prettier                                        | 3.9.6            | 3.10.2          |
| eslint-config-prettier / eslint-plugin-prettier | 10.1.8 / 5.5.6   | 10.1.9 / 5.5.7  |
| jest-environment-jsdom                          | 30.5.1           | 30.5.2          |
| ts-jest                                         | 29.4.12          | 29.4.15         |

## Phase 2: Next.js 16.5

`next`, `eslint-config-next`, `@next/eslint-plugin-next`: 16.4.6 to 16.5.0 (released 2026-12-02).
Start no earlier than mid-December, and take the newest 16.5.x patch then.

## Phase 3: majors that are compatible today

| Package                   | Change              | Note                                                                                                          |
| ------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------- |
| typescript                | 5.9.3 to 6.0.3      | typescript-eslint and eslint-config-next require `<6.1.0`; pin `~6.0.3`. Read the 6.0 breaking changes first. |
| @testing-library/jest-dom | 7.0.1 to 8.0.0      | Needs Node >=22. Read the changelog; matcher behaviour may differ.                                            |
| @types/node               | 26 to ^24 (24.19.4) | Downgrade on purpose: types should match the Node 24 runtime.                                                 |

## Phase 4: Tailwind CSS 3.4 to 4 (separate project)

Config moves to CSS and the PostCSS plugin changes. Affects the theme tokens in `tailwind.config.ts`,
`tailwind.config.test.ts` and `src/styles/globals.css`. Needs light/dark, desktop/mobile screenshot comparison.

## On hold

| Package      | Blocker                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------- |
| eslint 10    | eslint-plugin-react, eslint-plugin-import and eslint-plugin-jsx-a11y do not list 10 as a peer |
| typescript 7 | typescript-eslint requires `<6.1.0`; ts-jest requires `<7`                                    |

## Housekeeping

- Remove the `glob` / `minimatch` overrides in `package.json` once upstream packages depend on fixed versions.
- The `release` script calls `release-it`, which is not a dependency. Add it or delete the script.
- Add `engines.node` (24.x) to `package.json`. With the overrides, `npm ci` needs npm 11; npm 10 rejects the lockfile.
- Repair the E2E baseline: 39 of 150 specs fail on `main` (observed causes include stale CMS fixtures such as `displayName` and no `metaTitle`, and pre-redesign colour expectations).

## Testing

No new modules are added, so the existing tests and fixtures (`jest.setup.ts`, `__mocks__`, `e2e/fixtures`) are the base.

| Level                                  | Command                                                                                                                                      | Pass criteria                                                                                                                       |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Unit                                   | `npm test`                                                                                                                                   | all suites pass; snapshot changes reviewed one by one                                                                               |
| Coverage                               | `npx jest --coverage`                                                                                                                        | no drop against `main`                                                                                                              |
| Static                                 | `npm run lint && npm run typecheck && npm run build`                                                                                         | zero errors (build first on a clean checkout)                                                                                       |
| Audit                                  | `npm audit`                                                                                                                                  | 0 vulnerabilities                                                                                                                   |
| Integration                            | `next start`, then check `/`, the four legacy redirects, `/sitemap.xml`, `/robots.txt`, `/api/articles/me/published`, one `/_next/image` URL | expected status codes                                                                                                               |
| Failure paths                          | covered by `src/api/__tests__` (CMS and blog fetch failures, empty data)                                                                     | pass                                                                                                                                |
| End to end                             | Playwright on the Pavilion, never the Beelink, against a production build with `e2e/setup.cjs` preloaded                                     | no new failures against a baseline run on `main`. `pavilion-e2e` cannot be used as is: it installs with pnpm and this repo uses npm |
| Visual (phases 3, 4 and react updates) | headless screenshots, light/dark, desktop/mobile                                                                                             | reviewed and approved                                                                                                               |
| Deploy                                 | Vercel preview, then production checks after merge                                                                                           | same results as integration                                                                                                         |

New tests per phase are added only where behaviour or a config contract changes (for example, rewriting `tailwind.config.test.ts` in Phase 4).
