
# Imagen base de Node.js
FROM node:22-alpine

# Directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias de produccion
RUN npm ci --omit=dev

# Copiar el codigo de la aplicacion
COPY app.js .

# Puerto de la aplicacion
EXPOSE 10000

# Iniciar la aplicacion
CMD ["npm", "start"]
