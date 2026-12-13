# Stage 1: Compile TypeScript
FROM node:20-alpine AS builder
WORKDIR /app/server

COPY server/package*.json ./
RUN npm ci

COPY server/ ./
COPY shared/ ../shared/
RUN npx tsc

# Stage 2: Lean production runtime
FROM node:20-alpine AS runner
WORKDIR /app/server
ENV NODE_ENV=production

COPY server/package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/server/dist ./dist

EXPOSE 5000
CMD ["node", "dist/index.js"]