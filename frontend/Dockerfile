# Stage 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

RUN npm install -g pnpm@9

COPY package*.json pnpm-lock.yaml ./

RUN pnpm install

COPY . .
ARG VITE_ENV
ARG VITE_STOCKUP_API_BASE_URL
ARG VITE_CRYPTO_JS_SECRET
ENV VITE_ENV=$VITE_ENV
ENV VITE_STOCKUP_API_BASE_URL=$VITE_STOCKUP_API_BASE_URL
ENV VITE_CRYPTO_JS_SECRET=$VITE_CRYPTO_JS_SECRET

RUN pnpm run build

# Stage 2: Production
FROM nginx:alpine AS production

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:80 || exit 1

CMD ["nginx", "-g", "daemon off;"]
