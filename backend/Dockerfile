FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

# Backend runs on port 5000
EXPOSE 5000

CMD ["npm", "start"]
