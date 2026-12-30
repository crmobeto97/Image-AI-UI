# Troubleshooting — Image-AI-UI

Record of every known problem: symptom → cause → fix → prevention. Entries are never replaced or moved.

## 1. Buttons lost the pointer cursor after Tailwind CSS 4

- **Symptom**: hovering buttons shows the default arrow cursor.
- **Cause**: Tailwind 4's preflight no longer sets `cursor: pointer` on buttons.
- **Fix**: base rule in `src/app/globals.css` that sets `cursor: pointer` on enabled `button` and `[role="button"]`.
- **Prevention**: read the Tailwind upgrade guide's preflight changes on every major upgrade.

## 2. `bg-progress` stopped working after Tailwind CSS 4

- **Symptom**: the upload progress bar has no gradient.
- **Cause**: Tailwind 4 has no theme namespace for background images, so `--background-image-progress` generates no class.
- **Fix**: declare it with `@utility bg-progress { background-image: … }` in `src/app/globals.css`.

## 3. `react-hooks/set-state-in-effect` lint errors after React 19.3

- **Symptom**: `npm run lint` fails with "Calling setState synchronously within an effect".
- **Cause**: `eslint-plugin-react-hooks` 7 forbids synchronous `setState` in effects.
- **Fix**: derive the value during render (visible selection), key async state by its input (preview), or use `useSyncExternalStore` (session token).

## 4. `next dev` creates an `AGENTS.md`

- **Symptom**: an untracked `AGENTS.md` with Next.js agent rules appears after `npm run dev`.
- **Cause**: Next.js 16 generates it by default.
- **Fix**: `agentRules: false` in `next.config.ts`.

## 5. TypeScript 7 / ESLint 10 cannot be installed

- **Symptom**: peer-dependency conflicts.
- **Cause**: `typescript-eslint` accepts TypeScript `<6.1`; the ESLint plugins in `eslint-config-next` accept ESLint 9.
- **Fix**: stay on TypeScript 6.0.x and ESLint 9.x ([DECISIONS](DECISIONS.md)).
- **In Dependabot PRs**: lint fails with `typescript-eslint does not support TS 7.0`. Both majors are ignored in `.github/dependabot.yml` since 2026-12-29.

## 6. Upload modal showed a scrollbar

- **Symptom**: the 360 px upload modal scrolled and clipped its corners.
- **Cause**: the content (icon, title, file list, buttons, padding) was taller than 360 px.
- **Fix**: smaller paddings and icon, and a single fixed-height line for the selection or the error.

## 7. Docker build fails with `invalid reference format`

- **Symptom**: `failed to parse stage name "node:-slim": invalid reference format`.
- **Cause**: `docker build` ran without `--build-arg NODE_VERSION`.
- **Fix**: `docker build --build-arg NODE_VERSION=$(cat .nvmrc) . -t node-1`.

## 8. Docker Desktop cannot mount `/tmp`

- **Symptom**: `mounts denied: The path /tmp/... is not shared from the host`.
- **Cause**: Docker Desktop only shares configured host paths.
- **Fix**: mount a path under the home directory, or keep the data inside the container.
