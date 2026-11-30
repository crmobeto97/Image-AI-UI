# Deployment — Image-AI-UI

## 1. Overview

This repository does not deploy itself. [Image-AI-Cloud-Infra](https://github.com/crmobeto97/Image-AI-Cloud-Infra) creates an EC2 instance whose user data clones **`main`** of this repository, writes `.env`, builds the Docker image and runs it. A release of this repository therefore reaches an environment the next time the infrastructure creates the instance.

## 2. Environments

| Environment | How it runs | Backend URL |
|-------------|-------------|-------------|
| local | `npm run dev` or Docker on the `image-ia` network | `http://localhost:8000/` |
| AWS (Terraform workspace) | Docker on EC2, built by the infra user data | `http://<instance-public-ip>:8000/`, written to `.env` at boot |

## 3. Release order

The infra user data must pass `NODE_VERSION` to `docker build`. Release Image-AI-Cloud-Infra 1.1.0 or newer before (or together with) this repository's 2.0.0 or newer.

## 4. Deploy steps

1. Release this repository to `main` ([COMMANDS §2.5](COMMANDS.md#25-release-to-main)).
2. Follow the deployment of [Image-AI-Cloud-Infra](https://github.com/crmobeto97/Image-AI-Cloud-Infra/blob/main/docs/DEPLOYMENT.md).

## 5. Smoke test

Open `http://<instance-public-ip>:3000`: the page must list the session's files without errors.

## 6. Rollback

Merge a revert into `main` (through a PR from `develop`) and recreate the instance. TBD: a faster rollback that does not need a new instance.
