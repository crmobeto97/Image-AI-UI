# Status — Image-AI-UI

_Last updated: 2026-12-30_

## Current state

| Component | State | Notes |
|-----------|-------|-------|
| UI (Figma Be-to-system design) | working | Released in 2.0.0 |
| Dependencies | working | Next.js 16, Tailwind 4, Node.js 26; `npm audit`: one moderate advisory in `semver`, used only by the lint tools |
| CI / PR checks | working | Both workflows run on every PR; not marked as required checks yet |
| Documentation | working | Repository rules and `docs/` added |

## Next step

- Mark the `CI` and `PR checks` workflows as required checks on `main`.
- Add unit tests for the components (none exist yet).

## Blockers

- None.

## Implemented locally, not deployed

- None.

## Session log

### 2026-12-30

- Released 2.0.3 (security update of minimatch).
- Released 2.0.2 (security updates of axios, cross-spawn and minimatch, GitHub Actions v7).

### 2026-12-29

- Merged the Dependabot security updates (axios, cross-spawn, minimatch) and the GitHub Actions v7 update; TypeScript 7 and ESLint 10 stay out.

### 2026-11-29

- Released 2.0.1 (repository rules, docs, CI, PR checks, Dependabot, `.gitignore` hardening).

### 2026-11-28

- Tagged the pre-change state as 1.0.0.
- Applied the Figma design and the backend's new endpoints; released 2.0.0 with the dependency upgrade.
- Adopted the repository rules and documentation, CI, PR checks and Dependabot; hardened `.gitignore`.
