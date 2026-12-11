FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY client/package.json client/
COPY server/package.json server/
RUN npm ci
COPY shared/ shared/
COPY client/ client/
RUN npm run build --workspace client

FROM nginxinc/nginx-unprivileged:alpine AS production
COPY --from=builder /app/client/dist /usr/share/nginx/html
COPY client/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
