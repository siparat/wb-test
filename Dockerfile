FROM node:24-alpine AS build
WORKDIR /opt/app
COPY *.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /opt/app
COPY --from=build /opt/app/package*.json ./
RUN npm ci --omit=dev
COPY --from=build /opt/app/dist ./dist
COPY knexfile.ts ./
COPY src/database/migrations ./src/database/migrations
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD curl -f http://localhost:3000/health || exit 1
CMD ["npm", "run", "start:prod"]
EXPOSE 3000
