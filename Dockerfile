# Single deployment path: one container running the Express server,
# which serves both the API routes and the built frontend.
FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM node:22-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
# Production dependencies only (server.cjs keeps packages external).
COPY package.json bun.lock ./
COPY --from=build /usr/local/bin/bun /usr/local/bin/bun
RUN bun install --frozen-lockfile --production && rm -rf /root/.bun
COPY --from=build /app/dist ./dist
COPY --from=build /app/public ./public
COPY firebase-applet-config.json ./
EXPOSE 8080
ENV PORT=8080
CMD ["node", "dist/server.cjs"]
