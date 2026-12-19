FROM node:18.20-alpine
WORKDIR /auto-parts-app
COPY package.json .
RUN npm install
COPY . .
CMD npm start