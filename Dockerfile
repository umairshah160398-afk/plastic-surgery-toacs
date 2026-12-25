FROM node:22-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev || npm install

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3001
ENV DATA_DIR=/data

VOLUME ["/data"]
EXPOSE 3001

CMD ["node", "--no-warnings", "server/index.js"]
