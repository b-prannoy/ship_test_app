FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Run in dev mode using nodemon for hot-reloading
CMD ["npm", "run", "dev"]
