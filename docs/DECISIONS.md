# Decisions — Image-AI-UI

Dated log of technical and process decisions. Newest first.

## 2026-12-30 — Dependabot security pull requests are moved to `develop`

- **Context**: GitHub opens security updates against the default branch (`main`) and ignores `target-branch`, which only covers version updates. `main` changes only through a `develop` → `main` pull request.
- **Decision**: keep the security updates enabled, change the base of each pull request to `develop` by hand, and make a release after merging it.
- **Alternatives**: turning them off (the fixes that the weekly update does not cover would depend on someone reading the alerts); making `develop` the default branch (the deployment clones the default branch).

## 2026-11-28 — Self-contained AGENTS.md

- **Decision**: `AGENTS.md` holds every working rule (git flow, commits, documentation, public repository rules) and is the only place where they are defined.

## 2026-11-28 — No history rewrite for old infrastructure identifiers

- **Context**: old commits contain public IPs of EC2 instances that no longer exist.
- **Decision**: keep the history (no force-push); never add new identifiers (see [AGENTS.md §1.4](../AGENTS.md#14-public-repository)).
- **Alternatives**: `git filter-repo` + force-push (breaks clones and the no-force-push rule).

## 2026-11-28 — Dependabot without Docker

- **Decision**: Dependabot tracks `npm` and `github-actions` only, in one weekly grouped PR into `develop`.
- **Reason**: the Dockerfile's `FROM` takes the Node.js version from a build arg filled from `.nvmrc`, which Dependabot cannot update; Node.js majors are a deliberate change.

## 2026-11-28 — Node.js version only in `.nvmrc`

- **Decision**: `.nvmrc` is the single source of the Node.js version; the Dockerfile requires `--build-arg NODE_VERSION` (no default) and CI uses `node-version-file: .nvmrc`.
- **Consequences**: `@types/node` must be bumped to the same major by hand.

## 2026-11-28 — TypeScript 6 and ESLint 9

- **Context**: TypeScript 7 and ESLint 10 exist, but `typescript-eslint` accepts TypeScript `<6.1` and the ESLint plugins bundled by `eslint-config-next` (react, import, jsx-a11y) accept ESLint 9 only.
- **Decision**: stay on TypeScript 6.0.x and ESLint 9.x until those peers allow newer majors.
- **Update 2026-12-29**: still blocked (`typescript-eslint` 8.79 accepts TypeScript `<6.1`; react, import and jsx-a11y accept ESLint up to 9). `.github/dependabot.yml` ignores both majors so the weekly PR can pass; remove those entries when the peers change.

## 2026-11-28 — Figma differences

- The view toggle highlights the current view (frames 629 and 662 show it reversed).
- The selected thumbnail uses a ring instead of a solid fill, so the photo stays visible.
- The "created by" field shows an anonymous label because there are no user accounts.
- Process and download buttons are added with the trash button's outline style.
