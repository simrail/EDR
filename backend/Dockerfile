FROM node:lts-alpine
WORKDIR /usr/api
COPY . .
RUN npm ci && npm run build
EXPOSE 8080
CMD ["npm", "run", "prod-start"]
