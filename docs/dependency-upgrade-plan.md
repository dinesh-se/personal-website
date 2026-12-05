# Dependency upgrade plan

Versions and peer ranges read from the npm registry on 2026-12-05. Re-check before each phase.
One PR per phase, in order. Rollback for any phase: revert its squash commit.

## Phase 1: minor and patch updates (done, #23)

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

## Phase 2: Next.js 16.5 (done, #25)

`next`, `eslint-config-next`, `@next/eslint-plugin-next`: 16.4.6 to 16.5.0.
`partialPrefetching: false` in `next.config.mjs` keeps the previous prefetch behaviour.

## Phase 3: majors that are compatible today (done)

| Package                   | Change              | Note                                                                                           |
| ------------------------- | ------------------- | ---------------------------------------------------------------------------------------------- |
| typescript                | 5.9.3 to 6.0.3      | typescript-eslint requires `<6.1.0`, hence `~6.0.3`. `types` is now listed in `tsconfig.json`. |
| @testing-library/jest-dom | 7.0.1 to 8.0.0      | The only breaking change drops Vitest below 5; this repo uses Jest.                            |
| @types/node               | 26 to ^24 (24.19.4) | Downgraded on purpose: types match the Node 24 runtime, now declared in `engines.node`.        |

## Phase 4: Tailwind CSS 3.4 to 4 (done)

`tailwindcss` 4.3.5 with `@tailwindcss/postcss`; `autoprefixer` and `tailwind.config.ts` are removed.

- The theme lives in `src/styles/globals.css`; `src/styles/globals.test.ts` checks the light and dark tokens.
- Gradient shades and the font stack are pinned to their Tailwind 3 values, and gradients interpolate in sRGB.
- `hover:` styles now apply only on devices that can hover.
- Browser support is Safari 16.4+, Chrome 111+ and Firefox 128+.

## On hold

| Package      | Blocker                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------- |
| eslint 10    | eslint-plugin-react, eslint-plugin-import and eslint-plugin-jsx-a11y do not list 10 as a peer |
| typescript 7 | typescript-eslint requires `<6.1.0`; ts-jest requires `<7`                                    |

## Housekeeping

- Remove the `glob` / `minimatch` overrides in `package.json` once upstream packages depend on fixed versions.
- With the overrides, `npm ci` needs npm 11 or later; npm 10 rejects the lockfile.

## Testing

No new modules are added, so the existing tests and fixtures (`jest.setup.ts`, `__mocks__`, `e2e/fixtures`) are the base.

| Level                                  | Command                                                                                                                                      | Pass criteria                                         |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Unit                                   | `npm test`                                                                                                                                   | all suites pass; snapshot changes reviewed one by one |
| Coverage                               | `npx jest --coverage`                                                                                                                        | no drop against `main`                                |
| Static                                 | `npm run lint && npm run typecheck && npm run build`                                                                                         | zero errors (build first on a clean checkout)         |
| Audit                                  | `npm audit`                                                                                                                                  | 0 vulnerabilities                                     |
| Integration                            | `next start`, then check `/`, the four legacy redirects, `/sitemap.xml`, `/robots.txt`, `/api/articles/me/published`, one `/_next/image` URL | expected status codes                                 |
| Failure paths                          | covered by `src/api/__tests__` (CMS and blog fetch failures, empty data)                                                                     | pass                                                  |
| End to end                             | `npm run test:e2e` on the Pavilion, never the Beelink (production build with mocked CMS and blog APIs)                                       | all specs pass                                        |
| Visual (phases 3, 4 and react updates) | headless screenshots, light/dark, desktop/mobile                                                                                             | reviewed and approved                                 |
| Deploy                                 | Vercel preview, then production checks after merge                                                                                           | same results as integration                           |

New tests per phase are added only where behaviour or a config contract changes (for example, replacing the Tailwind config test with a theme test in Phase 4).
