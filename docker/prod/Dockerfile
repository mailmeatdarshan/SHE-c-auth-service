FROM node:26-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci --ignore-scripts

COPY . .

RUN npm run build


FROM node:26-alpine AS production

ENV NODE_ENV=production

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev --ignore-scripts

COPY --from=builder /app/dist ./

RUN mkdir -p /app/logs && chown -R node:node /app

USER node

EXPOSE 5001

CMD ["node", "./src/server.js"]
