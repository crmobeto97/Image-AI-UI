# Testing — Image-AI-UI

## 1. Overview

There are no automated unit or end-to-end tests yet. Quality gates are the type-check, the linter and the production build, plus a manual visual check against the Figma exports for UI changes.

## 2. Strategy and rules

- Every change must pass the type-check, lint and build (§4) before merging into `develop`.
- A `fix` commit ships with a regression test (enforced by `pr_checks.py`); add the test framework with the first fix that needs it.
- Visual changes are compared with `docs/design/` at a 1440×769 viewport.
- Coverage target: TBD (no test framework yet).

## 3. Planned

- Vitest + Testing Library for components and hooks.
- A Playwright smoke test against a local backend.

## 4. How to run

Select the Node.js version and install the dependencies first:

```bash
nvm use
npm ci
```

| Check | Command |
|-------|---------|
| Type-check | `npx tsc --noEmit` |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Dependency audit | `npm audit` |

Manual check: run the backend locally, then `npm run dev` with `NEXT_PUBLIC_ENVIRONMENT=local`, upload a few images and go through grid, list, search, sort, details, upload, process, download and delete.

## 5. End-to-end tests on staging

N/A — there is no staging environment.

## 6. CI

| Workflow | When | What |
|----------|------|------|
| `CI` (`.github/workflows/ci.yml`) | PRs into `main`/`develop`, pushes to `develop` | `npm ci`, type-check, lint, build |
| `PR checks` (`.github/workflows/pr-checks.yml`) | PRs into `main`/`develop` | `pr_checks.py` (branch flow, commits, docs, secret files, checklist) and gitleaks |

## 7. Test data

Sample images live in the backend repository (`test/images/`).
