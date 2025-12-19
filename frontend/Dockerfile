# Stage 1: Build aplikasi
FROM node:22-alpine AS build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Sajikan pakai Nginx
FROM nginx:stable-alpine
# Copy hasil build Vite (folder dist) ke folder html Nginx
COPY --from=build-stage /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]