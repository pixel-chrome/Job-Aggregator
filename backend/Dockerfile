FROM node:20-alpine

RUN apk add --no-cache openssl libc6-compat mariadb-client netcat-openbsd

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000
CMD ["sh", "-c", "npm install && npx prisma generate --schema prisma/schema.prisma && npx tsx src/app.ts"]