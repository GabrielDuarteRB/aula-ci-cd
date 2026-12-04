FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --include=dev

COPY . .

USER node

CMD ["npm", "start"]