# Etapa 1: compilación de la aplicación React + Vite
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG VITE_POKEAPI_BASE_URL
ENV VITE_POKEAPI_BASE_URL=${VITE_POKEAPI_BASE_URL}

RUN npm run build

# Etapa 2: servidor web ligero Nginx para producción
FROM nginx:1.27-alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
