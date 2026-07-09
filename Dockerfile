# ---- Build Stage ----
FROM node:20-slim AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Generate Prisma client for the build
RUN npx prisma generate

# Build Next.js
RUN npm run build

# ---- Production Stage ----
FROM node:20-slim AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copy only what's needed at runtime
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.mjs ./

# Re-generate Prisma client for runtime platform
RUN npx prisma generate

EXPOSE 3000

# Push DB schema (idempotent), then start the server
CMD ["sh", "-c", "npx prisma db push && npx next start -p 3000"]
