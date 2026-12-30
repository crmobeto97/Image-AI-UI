# Changelog

All notable changes to this project are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versioning: [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.0.3] - 2026-12-30

### Security

- minimatch 11.0.31, which fixes GHSA-p9q2-3w37-w9wr. Only the lint tools use this package.

## [2.0.2] - 2026-12-30

### Changed

- GitHub Actions `checkout` and `setup-node` updated to v7.
- Dependabot no longer proposes major versions of TypeScript and ESLint, which the lint tools do not accept yet.
- `pr_checks.py` skips the commits written by Dependabot in the commit format check.

### Security

- axios 1.22.0 and cross-spawn 7.1.2, which fix their published advisories.
- minimatch 11.0.10, which fixes GHSA-3924-r96c-gp9w. GHSA-p9q2-3w37-w9wr, published on 2026-12-30, needs 11.0.25 and is still pending; only the lint tools use this package.

## [2.0.1] - 2026-11-29

### Added

- Project rules and documentation: `AGENTS.md`, `CLAUDE.md` and `docs/` (architecture, commands, configuration, decisions, deployment, security, status, testing, troubleshooting).
- PR template, `pr-checks` workflow (branch flow, commit format, docs, secret files, gitleaks), CI workflow (type-check, lint, build) and a grouped weekly Dependabot configuration.

### Changed

- README restructured (stack, structure, design, configuration, quick start, documentation).
- License copyright holder set to `crmobeto97`.

### Security

- `.gitignore` now covers `.env.*`, keys (`*.pem`, `*.key`) and Terraform variable/state files.

## [2.0.0] - 2026-11-28

### Added

- New UI from the Figma **Be-to-system** design: toolbar with search, date/name sort and list/grid toggle; grid with thumbnails; list with checkboxes; details panel; three-step upload modal with real progress; delete with confirmation; process and download icons.
- Uses the backend's `GET /images/list` and `DELETE /images/file` (requires Image-AI-Backend 2.0.0).
- Figma exports in `docs/design/`.

### Changed

- Next.js 16, React 19.3, Tailwind CSS 4, TypeScript 6, ESLint 9 flat config, axios 1.21, TanStack Query 5.108, uuid 14.
- The Node.js version lives only in `.nvmrc` (26); `docker build` requires `--build-arg NODE_VERSION`.
- Docker image based on `node:<version>-slim`, `npm ci`, non-root user, `.dockerignore`.

### Security

- `npm audit` reports 0 vulnerabilities (23 before, one critical in Next.js).

## [1.0.0] - 2026-11-28

### Added

- First versioned release: upload modal, list and grid views of raw and processed images, preview, download and AI processing; anonymous session UUID in `localStorage`; Docker image.
