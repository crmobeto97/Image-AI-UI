# Architecture — Image-AI-UI

## 1. Overview

Single-page Next.js application (App Router, client component page) that manages the images of an anonymous session against [Image-AI-Backend](https://github.com/crmobeto97/Image-AI-Backend).

```
Browser ──HTTP──▶ Next.js server (static page, port 3000)
   │
   └──HTTP (axios / <img>)──▶ Image-AI-Backend (FastAPI, port 8000)
```

## 2. Components

| Component | Path | Responsibility |
|-----------|------|----------------|
| Layout | `src/app/layout.tsx` | Montserrat font, header, React Query provider |
| Page | `src/app/page.tsx` | State (search, sort, view, selection), queries and mutations, composes the screen |
| Toolbar | `src/components/toolbar/` | Breadcrumb, upload button, search, date/name sort menus, list/grid toggle, process/download/delete buttons |
| File grid / table | `src/components/file-grid/`, `src/components/file-table/` | Grid with thumbnails; table with checkboxes and select-all |
| Details panel | `src/components/details-panel/` | Name, type, size, creation date, state and preview of the selected file |
| Upload modal | `src/components/upload/` | Three steps: select (drag & drop) → progress → summary |
| UI primitives | `src/components/ui/`, `src/components/icons/` | Button, IconButton, Checkbox, Modal; outline SVG icon set |
| API client | `src/apis/` | axios instance (`baseURL` from `src/utils/constants.ts`) and `ImagesAPI` |
| Session | `src/hooks/useSessionToken.ts` | Anonymous UUID stored in `localStorage` (`unique_token`) |

## 3. Main flows

- **List**: `GET /images/list?uuid=<token>` through TanStack Query (`["images", token]`); search and sort happen in the browser.
- **Upload**: `POST /images/raw` (multipart: `token`, `files[]`) with real progress (`onUploadProgress`) and cancel (`AbortController`); the query is invalidated afterwards.
- **Process**: `POST /detect/` (`token`) runs the model over the session's raw images.
- **Preview / download / thumbnails**: `GET /images/file?uuid=&status_process=&filename=`.
- **Delete**: `DELETE /images/file` for each selected file, after an in-page confirmation.

Selections only apply to visible files, so download and delete never act on a file hidden by the search.

## 4. Data

No database. The only client state that persists is the session UUID in `localStorage`. Files and metadata live in the backend.

## 5. Infrastructure

Built as a Docker image (`node:<.nvmrc>-slim`) and run on an EC2 instance created by [Image-AI-Cloud-Infra](https://github.com/crmobeto97/Image-AI-Cloud-Infra). See [DEPLOYMENT.md](DEPLOYMENT.md).

## 6. External services

| Service | Use |
|---------|-----|
| Image-AI-Backend | All data and AI processing |
| Google Fonts (via `next/font`) | Montserrat, downloaded at build time |
