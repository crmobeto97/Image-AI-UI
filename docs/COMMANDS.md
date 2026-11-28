# Commands — Image-AI-UI

> Practical summary of the day-to-day commands. **Not the source of truth**: each section links to it.

## 1. Index

| Topic | Commands | Source of truth |
|-------|----------|-----------------|
| Day-to-day work | [§2](#2-day-to-day-work) | [AGENTS.md §1.3](../AGENTS.md#13-git-flow) |
| Run locally | [§3](#3-run-locally) | [README](../README.md#quick-start) |
| Tests and QA | [§4](#4-tests-and-qa) | [TESTING.md](TESTING.md#4-how-to-run) |
| E2E on staging | N/A — there is no staging environment | — |
| Deploy | [§5](#5-deploy) | [DEPLOYMENT.md](DEPLOYMENT.md) |
| Troubleshooting | N/A — no recurring routines yet | [TROUBLESHOOTING.md](TROUBLESHOOTING.md) |

---

## 2. Day-to-day work

Source: [AGENTS.md §1.3](../AGENTS.md#13-git-flow)

### 2.1 Start a task

Switch to the integration branch.

```bash
git checkout develop
```

Download the latest changes from the remote.

```bash
git pull origin develop
```

Create the work branch for this task.

```bash
git checkout -b feature/short-description
```

### 2.2 Commit

Choose, piece by piece, which changes go into the commit.

```bash
git add -p
```

Create the commit (Conventional Commits, in English).

```bash
git commit -m "feat(scope): short summary"
```

### 2.3 Merge locally into develop

Run the checks of §4 and update `docs/STATUS.md` and `docs/CHANGELOG.md` first.

Run the PR checks on the work branch; it must exit with code `0`.

```bash
BASE_SHA=$(git merge-base develop HEAD) HEAD_SHA=HEAD BASE_REF=develop HEAD_REF=$(git branch --show-current) PR_BODY="- [x] local run" python3 .github/scripts/pr_checks.py
```

Switch to `develop`.

```bash
git checkout develop
```

Merge the work branch, keeping a merge commit.

```bash
git merge --no-ff feature/short-description
```

Delete the merged work branch.

```bash
git branch -d feature/short-description
```

### 2.4 "Close the changes"

Download the remote branches, so `origin/main` is current.

```bash
git fetch origin
```

Run the PR checks as the release PR (`develop` → `main`); it must exit with code `0`.

```bash
BASE_SHA=$(git merge-base origin/main develop) HEAD_SHA=develop BASE_REF=main HEAD_REF=develop PR_BODY="- [x] local run" python3 .github/scripts/pr_checks.py
```

Upload `develop` to the remote. Only when the user says "Close the changes".

```bash
git push origin develop
```

### 2.5 Release to main

Open the release pull request from `develop` to `main` (never push to `main`).

```bash
gh pr create --base main --head develop --title "Release vX.Y.Z" --body-file .github/pull_request_template.md
```

After the merge, download `main`.

```bash
git fetch origin
```

Create the annotated tag on the merge commit.

```bash
git tag -a vX.Y.Z -m "vX.Y.Z" origin/main
```

Upload the tag.

```bash
git push origin vX.Y.Z
```

Create the GitHub Release with the CHANGELOG entry as notes.

```bash
gh release create vX.Y.Z --verify-tag --title vX.Y.Z --notes-file release-notes.md
```

---

## 3. Run locally

Source: [README — Quick start](../README.md#quick-start)

### 3.1 Configure

Select the Node.js version from `.nvmrc`.

```bash
nvm use
```

Create the local environment file from the example (then edit its values).

```bash
cp .env.example .env
```

### 3.2 Install

Install the exact dependencies from the lock file.

```bash
npm ci
```

### 3.3 Run

Start the development server on port 3000.

```bash
npm run dev
```

### 3.4 Docker

Build the image with the Node.js version from `.nvmrc`.

```bash
docker build --build-arg NODE_VERSION=$(cat .nvmrc) . -t node-1
```

Run the container in the background on the `image-ia` network.

```bash
docker run --rm -d --name front-end --network image-ia --ip 10.0.0.2 -p 3000:3000 node-1
```

Stop the container.

```bash
docker stop front-end
```

---

## 4. Tests and QA

Source: [TESTING.md](TESTING.md#4-how-to-run)

### 4.1 Type-check

Check the TypeScript types without emitting files.

```bash
npx tsc --noEmit
```

### 4.2 Lint

Run ESLint over the project.

```bash
npm run lint
```

### 4.3 Build

Build the production bundle (also type-checks).

```bash
npm run build
```

### 4.4 Dependency audit

List known vulnerabilities in the installed packages.

```bash
npm audit
```

---

## 5. Deploy

Source: [DEPLOYMENT.md](DEPLOYMENT.md)

Deployment is done by [Image-AI-Cloud-Infra](https://github.com/crmobeto97/Image-AI-Cloud-Infra): its EC2 user data clones `main` of this repository and builds the image. There is no command to run from this repository.
