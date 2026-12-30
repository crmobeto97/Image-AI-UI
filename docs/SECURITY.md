# Security — Image-AI-UI

## 1. Secrets

- The UI holds no secrets; all its configuration is public (`NEXT_PUBLIC_*`).
- `.env`, `.env.*` (except `.env.example`), keys and Terraform files are ignored by git.
- This repository is public: see the rules in [AGENTS.md §1.4](../AGENTS.md#14-public-repository).

## 2. Authentication and authorization

There are no user accounts. Each browser generates a random UUID (`unique_token` in `localStorage`) and the backend groups files by that UUID. Anyone who knows a UUID can read and delete its files.

## 3. Security checks

- `pr-checks` workflow: blocks secret files and runs gitleaks on every PR.
- CI workflow: type-check, lint and build.
- Dependabot: one weekly PR with every dependency update, plus one PR per security update, which is moved to `develop` ([DECISIONS](DECISIONS.md)); `npm audit` before each release.

## 4. Known gaps

| Gap | Impact | Status |
|-----|--------|--------|
| No authentication; the session UUID is the only key | Anyone with a UUID can see or delete its files | Open |
| Backend reached over plain HTTP | Traffic is not encrypted | Open |
| Default `prod` fallback points to `http://127.0.0.1:8000/` | Misconfigured builds fail silently | Open |
| `src/utils/constants.ts` keeps a hard-coded `dev` backend address | The `dev` environment depends on an old instance | Open |

## 5. Reporting a vulnerability

Open a GitHub security advisory in this repository (Security → Report a vulnerability). Do not open a public issue.
