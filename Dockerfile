FROM node:18-alpine
WORKDIR /app

COPY . .

RUN npm i --legacy-peer-deps

RUN npm run build

CMD ["npm", "start"]

EXPOSE 3000