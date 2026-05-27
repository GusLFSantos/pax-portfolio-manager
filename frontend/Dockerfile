FROM node:current-slim

WORKDIR /usr/src/app

ADD . /usr/src/app/
RUN rm -rf node_modules package-lock.json || true

RUN npm install

EXPOSE 8080

CMD [ "npm", "start" ]
