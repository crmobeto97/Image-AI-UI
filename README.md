# Image-AI-UI

Front-end for Image-AI: upload images, browse them in a grid or a list, see their details, run the AI detector over them, download and delete them.

Related repositories: [Image-AI-Backend](https://github.com/crmobeto97/Image-AI-Backend) (API and model) and [Image-AI-Cloud-Infra](https://github.com/crmobeto97/Image-AI-Cloud-Infra) (AWS infrastructure and deployment).

## Table of contents

- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Design](#design)
- [Configuration](#configuration)
- [Quick start](#quick-start)
- [Documentation](#documentation)
- [License](#license)

---

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript 6 · Tailwind CSS 4 · TanStack Query · axios · Docker. Node.js version: [`.nvmrc`](.nvmrc).

## Project structure

```
src/
├── app/            # layout, page, React Query provider, global styles
├── apis/           # axios instance and Images API client
├── components/     # header, toolbar, file-grid, file-table, details-panel, upload, ui, icons
├── hooks/          # useSessionToken (anonymous session UUID in localStorage)
├── types/          # ImageFile and UI types
└── utils/          # backend URL selection and formatters
```

Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Design

The UI follows the Figma file **Be-to-system**. Exported frames live in [`docs/design/`](docs/design):

| File | Screen |
|---|---|
| `01-grid.png` | Grid view with details panel |
| `02-list.png` | List view |
| `03-upload.png` | Upload modal (drag & drop) |
| `04-progress-start.png` … `07-progress-done.png` | Upload progress |
| `08-upload-summary.png` | Uploaded files summary |
| `view-toggle.png` | List / grid toggle |

Design tokens (colors, font, shadows) are in the `@theme` block of `src/app/globals.css`; icons are inline SVGs in `src/components/icons`.
The process (AI) and download buttons are not in the Figma file and follow the same outline icon style as the trash button.

## Configuration

Copy `.env.example` to `.env` and set:

| Variable | Values |
|---|---|
| `NEXT_PUBLIC_ENVIRONMENT` | `local` (backend on `http://localhost:8000/`), `kubernetes`, `dev` or `prod` |
| `NEXT_PUBLIC_API_URL` | Backend URL used when `NEXT_PUBLIC_ENVIRONMENT=prod` |

`NEXT_PUBLIC_*` values are inlined at build time. Full reference: [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

The Node.js version lives **only** in [`.nvmrc`](.nvmrc): `nvm use` reads it locally and the Docker build receives it as `--build-arg NODE_VERSION=$(cat .nvmrc)` (the build fails without it).

## Quick start

### Local (Node.js)

Requires a running backend (see [Image-AI-Backend](https://github.com/crmobeto97/Image-AI-Backend#quick-start)).

```bash
nvm use
npm ci
npm run dev
```

The app opens on `http://localhost:3000`.

### Docker

1. Create the shared Docker network once, with the script in the backend repository ([`network/create_docker_network.sh`](https://github.com/crmobeto97/Image-AI-Backend/blob/main/network/create_docker_network.sh)). Its name is `image-ia`.
2. Build the image:

   ```bash
   docker build --build-arg NODE_VERSION=$(cat .nvmrc) . -t node-1
   ```

3. Run it in the background:

   ```bash
   docker run --rm -d --name front-end --network image-ia --ip 10.0.0.2 -p 3000:3000 node-1
   ```

   Or start an interactive shell with the code mounted from the host (changes apply without rebuilding):

   ```bash
   docker run -it --rm --name front-end --network image-ia --ip 10.0.0.2 -p 3000:3000 -v "$(pwd)":/home/realtime node-1 bash
   ```

   Inside the container, run `npm ci` and `npm run dev -- -H 0.0.0.0 -p 3000` from `/home/realtime`.

Flags: `--rm` removes the container when it stops, `-d` runs it in the background, `-it` opens an interactive session, `--name` names the container, `-p <host>:<container>` publishes a port. More: [docker container run](https://docs.docker.com/reference/cli/docker/container/run/#options).

## Documentation

- [AGENTS.md](AGENTS.md): working rules (read first)
- [Architecture](docs/ARCHITECTURE.md)
- [Commands](docs/COMMANDS.md)
- [Configuration](docs/CONFIGURATION.md)
- [Testing](docs/TESTING.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Security](docs/SECURITY.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Decisions](docs/DECISIONS.md)
- [Changelog](docs/CHANGELOG.md)
- [Status](docs/STATUS.md)
- [Design exports](docs/design)

## License

[MIT](LICENSE)
