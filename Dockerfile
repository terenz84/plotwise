# Fase 1: Compilazione di React/TypeScript
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Fase 2: Distribuzione tramite Nginx
FROM nginx:alpine
# NOTA: Se usi Vite, la cartella compilata è '/app/dist'. Se usi Create React App è '/app/build'.
COPY --from=builder /app/dist /usr/share/nginx/html

# Configura Nginx per ascoltare sulla porta 8080 (obbligatoria per Cloud Run)
RUN sed -i 's/listen\(.*\)80;/listen 8080;/g' /etc/nginx/conf.d/default.conf

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
