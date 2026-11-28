# Node version comes from .nvmrc (single source of truth):
#   docker build --build-arg NODE_VERSION=$(cat .nvmrc) . -t node-1
ARG NODE_VERSION
FROM node:${NODE_VERSION}-slim

ARG DEBIAN_FRONTEND=noninteractive
ENV TZ=America/Mexico_City
RUN apt-get update \
    && apt-get install -y --no-install-recommends tzdata \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /home/app

# Install dependencies first to reuse the layer cache
COPY package.json package-lock.json ./
RUN npm ci

# .env (NEXT_PUBLIC_* values) must exist before the build: they are inlined at build time
COPY . .
RUN npm run build \
    && mkdir -p /home/realtime \
    && chown -R node:node /home/app /home/realtime

USER node
EXPOSE 3000
CMD ["npm", "run", "start"]
