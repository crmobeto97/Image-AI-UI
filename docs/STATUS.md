# Status — Image-AI-UI

_Last updated: 2026-12-29_

## Current state

| Component | State | Notes |
|-----------|-------|-------|
| UI (Figma Be-to-system design) | working | Released in 2.0.0 |
| Dependencies | working | Next.js 16, Tailwind 4, Node.js 26; `npm audit`: one moderate advisory in `semver`, used only by the lint plugins |
| CI / PR checks | in progress | Workflows added; first run on the next PR |
| Documentation | working | Repository rules and `docs/` added |

## Next step

- Run the new `CI` and `PR checks` workflows on the next release PR and mark them as required checks.
- Add unit tests for the components (none exist yet).

## Blockers

- None.

## Implemented locally, not deployed

- None.

## Session log

### 2026-12-29

- Merged the Dependabot security updates (axios, cross-spawn, minimatch) and the GitHub Actions v7 update; TypeScript 7 and ESLint 10 stay out. Not released yet.

### 2026-11-29

- Released 2.0.1 (repository rules, docs, CI, PR checks, Dependabot, `.gitignore` hardening).

### 2026-11-28

- Tagged the pre-change state as 1.0.0.
- Applied the Figma design and the backend's new endpoints; released 2.0.0 with the dependency upgrade.
- Adopted the repository rules and documentation, CI, PR checks and Dependabot; hardened `.gitignore`.
