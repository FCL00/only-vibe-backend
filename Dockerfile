FROM node:24-alpine3.21

# Set working directory
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# BUILD TYPESCRIPT
RUN npm run build

# Expose app port
EXPOSE 3000

CMD npx prisma migrate deploy && npm run start



