FROM node:20-alpine

WORKDIR /app

COPY package.json ./

# Install dependencies
RUN npm install
# Install axios specifically just in case
RUN npm install axios react react-dom

CMD ["npm", "run", "dev"]
