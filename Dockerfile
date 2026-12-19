FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY . .
RUN npm test && npm run build

FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/server ./server
# The pinned Stripe SDK has no runtime dependencies. Verify this in the final image.
COPY --from=build /app/node_modules/stripe ./node_modules/stripe
RUN node -e "import('./server/app.mjs')"
EXPOSE 8080
CMD ["node", "server/container.mjs"]
