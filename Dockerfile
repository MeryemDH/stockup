# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm
COPY package*.json pnpm-lock.yaml .npmrc pnpm-workspace.yaml ./
RUN pnpm install
COPY . .
RUN pnpm prisma generate
RUN pnpm run build

# Stage 2: Production
FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
RUN npm install -g pnpm
COPY package*.json pnpm-lock.yaml .npmrc pnpm-workspace.yaml ./
RUN echo -e "onlyBuiltDependencies[]=@nestjs/core\nonlyBuiltDependencies[]=@prisma/engines\nonlyBuiltDependencies[]=prisma\nonlyBuiltDependencies[]=@scarf/scarf" >> .npmrc && \
    pnpm install --prod --config.unsafe-perm=true
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma.config.ts ./prisma.config.ts
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/v1/health || exit 1
CMD ["sh", "-c", "npx prisma migrate deploy --schema prisma/schema.prisma && node dist/src/main"]