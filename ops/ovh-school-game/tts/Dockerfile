FROM node:22-alpine
WORKDIR /app
COPY package.json .
RUN npm install --omit=dev --no-audit --no-fund
COPY server.js .
ENV PORT=8093
EXPOSE 8093
USER node
CMD ["node", "server.js"]
