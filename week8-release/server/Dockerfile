FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY client/package.json client/
COPY server/package.json server/
RUN npm ci
COPY shared/ shared/
COPY server/ server/
RUN npm run build --workspace server

FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
COPY client/package.json client/
COPY server/package.json server/
RUN npm ci --omit=dev --workspace server
COPY --from=builder --chown=node:node /app/server/dist ./server/dist
USER node
EXPOSE 5000
CMD ["node", "server/dist/server/src/index.js"]
