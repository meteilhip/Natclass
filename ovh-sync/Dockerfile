FROM node:22-alpine
WORKDIR /app
COPY server.js .
VOLUME /data
ENV PORT=8092 DB_PATH=/data/sync.db
EXPOSE 8092
USER node
CMD ["node", "server.js"]
