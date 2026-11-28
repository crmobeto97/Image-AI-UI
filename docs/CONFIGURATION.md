# Configuration — Image-AI-UI

## 1. Environment variables

Defined in `.env` (copy from [`.env.example`](../.env.example)). `NEXT_PUBLIC_*` values are **inlined at build time**, so the `.env` file must exist before `npm run build` or `docker build`.

| Variable | Purpose | Example | Required |
|----------|---------|---------|----------|
| `NEXT_PUBLIC_ENVIRONMENT` | Selects the backend URL in `src/utils/constants.ts`: `local`, `kubernetes`, `dev` or `prod` (default `prod`) | `local` | No |
| `NEXT_PUBLIC_API_URL` | Backend URL used when `NEXT_PUBLIC_ENVIRONMENT=prod`; falls back to `http://127.0.0.1:8000/` when empty | `http://<backend-host>:8000/` | Only for `prod` |

## 2. Configuration files

| File | Purpose |
|------|---------|
| `.nvmrc` | Node.js version (single source of truth for local, Docker and CI) |
| `next.config.ts` | Next.js options (`agentRules: false`) |
| `src/app/globals.css` | Tailwind CSS 4 entry and design tokens (`@theme`) |
| `eslint.config.mjs` | ESLint flat config |
| `postcss.config.mjs` | `@tailwindcss/postcss` |
| `tsconfig.json` | TypeScript options (Next.js may update it on build) |

## 3. Secrets

The UI has no secrets: every value it uses is public by design (`NEXT_PUBLIC_*`). `.env` is ignored by git. On EC2 the `.env` file is written by the Image-AI-Cloud-Infra user data at deploy time.
