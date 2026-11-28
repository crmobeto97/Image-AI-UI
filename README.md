# Image-AI-UI

Front-end for Image-AI: upload images, browse them in a grid or list, see their details, run the AI detector over them, download and delete them. Backend: [Image-AI-Backend](https://github.com/crmobeto97/Image-AI-Backend).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript 6 · Tailwind CSS 4 · TanStack Query · axios.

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

Design tokens (colors, font, shadows) are in the `@theme` block of `src/app/globals.css` (Tailwind CSS 4); icons are inline SVGs in `src/components/icons`.
The process (AI) and download buttons are not in the Figma file and follow the same outline icon style as the trash button.

## Project structure

```
src/
├── app/            # layout, page and React Query provider
├── apis/           # axios instance and Images API client
├── components/     # header, toolbar, file-grid, file-table, details-panel, upload, ui, icons
├── hooks/          # useSessionToken (anonymous session UUID in localStorage)
├── types/          # ImageFile and UI types
└── utils/          # backend URL selection and formatters
```

## Environment variables

Copy `.env.example` to `.env`:

| Variable | Values |
|---|---|
| `NEXT_PUBLIC_ENVIRONMENT` | `local` (http://localhost:8000/), `kubernetes`, `dev` or `prod` |
| `NEXT_PUBLIC_API_URL` | Backend URL used when `NEXT_PUBLIC_ENVIRONMENT=prod` |

## Node version

The Node.js version lives **only** in [`.nvmrc`](.nvmrc). Everything else reads it:

- local: `nvm use` (or `nvm install`)
- Docker: `docker build --build-arg NODE_VERSION=$(cat .nvmrc) . -t node-1` (the build fails without it)

To upgrade Node, change `.nvmrc` and bump `@types/node` to the same major.

## Development

```bash
nvm use
npm ci
npm run dev        # http://localhost:3000
npx tsc --noEmit
npm run lint
npm run build
```

### Quick Start with Docker

1.  Create the backend on https://github.com/crmobeto97/Image-AI-Backend

1.  Create the network follow  [README.md](https://github.com/crmobeto97/Image-AI-Backend/blob/main/network/README.md ) in [network](https://github.com/crmobeto97/Image-AI-Backend/tree/main/network)

    1.  Enter in  [network](https://github.com/crmobeto97/Image-AI-Backend/tree/main/network)
    1.  Run script [create_docker_network.sh](https://github.com/crmobeto97/Image-AI-Backend/blob/main/network/create_docker_network.sh) 

    if you creatred before only run in your terminal

    1. network_name="image-ia"
    
1.  Build and Run node app container
    1.  Build in principal folder with the command:
        ```bash
        docker build --build-arg NODE_VERSION=$(cat .nvmrc) . -t node-1
        ```

    1.  Run the Container App:
        *   For interactive terminal session with the host local files (for modification and test in real team, not need re-build) run

            ```bash
            $ docker run -it --rm --name="front-end" --network $network_name --ip 10.0.0.2 -p 3000:3000 -v $(pwd):"/home/realtime" node-1 bash
            ```

            or

            ```bash
            $ docker run -it \
                --rm \
                --name "front-end" \
                --network $network_name \
                --ip 10.0.0.2 \
                -p 3000:3000 \
                -v $(pwd):"/home/realtime" \
                node-1 bash
            ```
            For run the application inside the terminal run:

            ```bash
            npm i
            ## for run
            npm run dev -- -H 0.0.0.0 -p 3000
            # or
            yarn dev
            # or
            pnpm dev
            # or
            bun dev
            ```

        *   For non interactive run

            ```bash
            docker run --rm -d --name="front-end" -p 3000:3000 node-1
            ```

        flags:

        * `--rm`&nbsp;&nbsp;&nbsp;&nbsp;    Erase the docker after stop
        * `-d`&nbsp;&nbsp;&nbsp;&nbsp;      Run container in background and print container ID
        * `-it`&nbsp;&nbsp;&nbsp;&nbsp;      Interactive session
        * `--name`&nbsp;&nbsp;&nbsp;&nbsp;   Containers name
        * `-p`&nbsp;&nbsp;&nbsp;&nbsp;       Publish a container's port(s) to the host (e.g., `-p <host port>:<container port>`)


        more information flags in [docker container run options](https://docs.docker.com/reference/cli/docker/container/run/#options)

<!-- Bibliografy -->
[1]: https://example          "example documentation"