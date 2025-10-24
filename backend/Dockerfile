FROM node:18-alpine
WORKDIR /app
COPY server.js .
RUN npm init -y
RUN npm install express mongoose cors
EXPOSE 3000
CMD ["node", "server.js"]