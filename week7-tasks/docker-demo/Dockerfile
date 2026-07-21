# ============================================================
# Week 7 — Docker: Multi-Stage Build for React App
# ============================================================
#
# WHY MULTI-STAGE?
#   Stage 1 (builder): uses a large Node.js image to compile/bundle the app.
#   Stage 2 (runtime): copies ONLY the built static files into a tiny nginx image.
#   Result: the final image is ~25 MB instead of ~1 GB (no Node.js in production).
#
# USAGE:
#   Build:  docker build -t react-app .
#   Run:    docker run -p 3000:80 react-app
#   Open:   http://localhost:3000
# ============================================================

# ── Stage 1: Build ───────────────────────────────────────────
FROM node:18-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package files first so Docker caches the npm install layer.
# If only source files change (not package.json), npm install is skipped on rebuild.
COPY package.json package-lock.json* ./

# Install all npm dependencies
RUN npm install --frozen-lockfile

# Copy the rest of the source code
COPY . .

# Build the production-optimised static files into /app/build
RUN npm run build

# ── Stage 2: Serve ────────────────────────────────────────────
FROM nginx:1.25-alpine

# Copy built static files from the builder stage into nginx's web root
COPY --from=builder /app/build /usr/share/nginx/html

# Copy our custom nginx config (handles React Router client-side routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# nginx listens on port 80 inside the container.
# The -p 3000:80 flag in docker run maps host port 3000 → container port 80.
EXPOSE 80

# Start nginx in foreground (not daemon) so the container stays running
CMD ["nginx", "-g", "daemon off;"]
