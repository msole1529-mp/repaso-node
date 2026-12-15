FROM node:20-alpine

WORKDIR /usr/rsc/app

COPY fuente/app/package.json ./

RUN npm install --omit=dev

COPY fuente/app/server.js ./

EXPOSE 3000

CMD ["npm", "start"]
