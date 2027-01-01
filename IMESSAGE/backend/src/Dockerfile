# ============================================================
# Monolith: Vite frontend + Express API
# Build from repo root:  docker build -t imessage .
# ============================================================

# ------------------------------------------------------------
# Stage 1: Build the SPA (Vite) 
# Produces static HTML/JS/CSS under frontend/ddocker --versionst
# ------------------------------------------------------------
FROM node:22-bookworm-slim AS frontend-build

WORKDIR /app/frontend

# Dependency install (cache-friendly: package files আগে copy)
COPY frontend/package.json frontend/package-lock.json ./
RUN npm install --no-audit --no-fund --legacy-peer-deps

# পুরো frontend source copy
COPY frontend/ ./

# Empty = browser calls /api on the same host as the page
ENV VITE_API_URL=

# Public Clerk key is embedded in client JS (build time এ লাগে)
ARG VITE_CLERK_PUBLISHABLE_KEY
ENV VITE_CLERK_PUBLISHABLE_KEY=$VITE_CLERK_PUBLISHABLE_KEY

# Production build → frontend/dist
RUN npm run build


# ------------------------------------------------------------
# Stage 2: Build the API bundle
# Backend ESM JS — npm run build copies src/ → dist/
# ------------------------------------------------------------
FROM node:22-bookworm-slim AS backend-build

WORKDIR /app

COPY backend/package.json backend/package-lock.json ./
RUN npm install --no-audit --no-fund

COPY backend/ ./
RUN npm run build


# ------------------------------------------------------------
# Stage 3: Runtime image (only prod deps + built assets)
# Express serves API routes + static files from public/
# ------------------------------------------------------------
FROM node:22-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001

# Production dependency install only
COPY backend/package.json backend/package-lock.json ./
RUN npm install --omit=dev --no-audit --no-fund && npm cache clean --force

# Backend build output (dist/) copy
COPY --from=backend-build /app/dist ./dist

# Frontend build output (dist/) → public/ (Express static serve করবে)
COPY --from=frontend-build /app/frontend/dist ./public

EXPOSE 3001

# Non-root user (security)
USER node

CMD ["node", "dist/index.js"]