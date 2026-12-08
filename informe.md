# Práctica: Dockerización de una aplicación web de tarjetas Pokémon con Dockerfile y Docker Compose

## 1. Título

Dockerización de una aplicación web de tarjetas Pokémon con Dockerfile y Docker Compose

## 2. Tiempo de duración

90 minutos.

## 3. Fundamentos

Docker es una herramienta que permite empaquetar una aplicación junto con todo lo que necesita para funcionar dentro de un contenedor. A diferencia de una máquina virtual, un contenedor no instala un sistema operativo completo desde cero, por lo que inicia en pocos segundos, consume menos recursos y funciona de la misma manera en cualquier computador o servidor.

En una aplicación web creada con React y Vite existen dos momentos distintos: la compilación y la ejecución. Al compilar, Node.js transforma el código del proyecto en archivos web sencillos que el navegador puede leer. Como esos archivos finales ya no necesitan Node.js para mostrarse, podemos usar un `Dockerfile` dividido en dos etapas. En la primera etapa se compila la aplicación, y en la segunda se copian únicamente los archivos generados hacia un servidor web ligero como Nginx. Así se obtiene una imagen mucho más pequeña y fácil de transportar.

Se utilizaran dos archivos de configuración importantes. El primero es `.env`, donde se guarda la dirección de la API externa (PokeAPI) sin escribirla fija dentro del código fuente. En Vite estas variables se leen al momento de compilar, por eso el `Dockerfile` las recibe antes de generar la página final. El segundo es `.dockerignore`, que evita copiar carpetas pesadas o archivos locales como `node_modules` o `.env` cuando Docker construye la imagen.


## 4. Conocimientos previos.

Para realizar esta práctica el estudiante necesita tener claros los siguientes temas:

- Fundamentos de HTML, CSS, JavaScript/TypeScript y componentes en React.
- Consumo de APIs REST mediante `fetch` y manejo de promesas asíncronas.
- Uso básico de terminal (PowerShell o Bash) y comandos de Git.
- Conceptos básicos de variables de entorno (`.env`) y puertos de red (`localhost`).
- Nociones elementales de imágenes, contenedores, `Dockerfile` y `docker compose`.

## 5. Objetivos a alcanzar

- Inicializar una aplicación React con TypeScript y Vite configurando variables de entorno en `.env` y `.env.example`.
- Consumir la PokeAPI respetando la URL base parametrizada para obtener y renderizar exactamente 10 tarjetas Pokémon con nombre, fotografía oficial y descripción en español.
- Implementar un archivo `.dockerignore` para optimizar el contexto de construcción y evitar copiar archivos locales innecesarios.
- Redactar un `Dockerfile` con soporte para argumentos de compilación.
- Orquestar el despliegue local mediante `docker-compose.yml`, validar la aplicación en el navegador y detener limpiamente los recursos al finalizar.

## 6. Equipo necesario:

- Node.js `v22.15.0` y npm `11.12.0`.
- Docker Engine `v29.5.2` (Docker Desktop) con Docker Compose `v5.1.3`.
- Git `v2.44.0` y editor de código (VS Code / Neovim)

## 7. Material de apoyo.


- Documentación oficial de Vite sobre variables de entorno: https://vite.dev/guide/env-and-mode
- Documentación oficial de React: https://react.dev/
- Documentación de la API pública PokeAPI v2: https://pokeapi.co/docs/v2

## 8. Procedimiento

**Paso 1: Crear el proyecto base en React**

Se inicializó el proyecto con su estructura base (`package.json`, `index.html`, archivos de TypeScript y `.gitignore`) y se instalaron las dependencias necesarias ejecutando:

```powershell
npm install
```

**Paso 2: Configurar las variables de entorno**

En la raíz del proyecto se crearon dos archivos para definir la dirección base de la PokeAPI:

- `.env` (archivo local que no se sube al repositorio):

```dotenv
VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2
```

- `.env.example` (archivo de ejemplo para compartir la estructura de configuración):

```dotenv
# URL base de la PokeAPI inyectada en tiempo de compilación por Vite
VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2
```

**Paso 3: Desarrollar la interfaz para mostrar 10 Pokémon**

Dentro de la carpeta `src/` se programó la aplicación siguiendo estos pasos:

1. Se leyó la URL de la API desde la variable de entorno configurada en `.env`.
2. Se creó el servicio de consulta para obtener la lista de los primeros 10 Pokémon.
3. Se diseñaron los componentes visuales para mostrar las 10 tarjetas ordenadas en pantalla, incluyendo un indicador de carga y un mensaje en caso de error.

**Paso 4: Crear el archivo `.dockerignore`**

Se creó el archivo `.dockerignore` para evitar que Docker copie carpetas pesadas, compilaciones anteriores o archivos locales innecesarios al construir la imagen:

```dockerignore
node_modules
dist
build
.env
.env.local
.env.*.local
.git
.gitignore
.vscode
.idea
*.log
npm-debug.log*
docs
informe.md
README.md
```

**Paso 5: Escribir el `Dockerfile` y la configuración de Nginx**

Se preparó el archivo `nginx.conf` para servir la página web y se redactó un `Dockerfile` en dos etapas: la primera instala dependencias y compila la aplicación React usando la variable de entorno de la API, y la segunda copia el resultado final hacia Nginx.

```dockerfile
# Compilación de la aplicación React
FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_POKEAPI_BASE_URL
ENV VITE_POKEAPI_BASE_URL=${VITE_POKEAPI_BASE_URL}
RUN npm run build

# Servidor web ligero Nginx
FROM nginx:1.27-alpine AS production
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Paso 6: Configurar `docker-compose.yml`**

Se creó el archivo `docker-compose.yml` para construir el contenedor automáticamente, pasarle la variable de entorno desde `.env` y habilitar el acceso en el puerto `8080`:

```yaml
services:
  pokedex-app:
    container_name: pokedex-cards-app
    build:
      context: .
      dockerfile: Dockerfile
      args:
        VITE_POKEAPI_BASE_URL: ${VITE_POKEAPI_BASE_URL}
    ports:
      - "8080:80"
    restart: unless-stopped
```

**Paso 7: Construir, probar en el navegador y detener el contenedor**

Se construyó e inició el contenedor en segundo plano ejecutando:

```powershell
docker compose up -d --build
```

Luego se abrió `http://localhost:8080` en el navegador y se comprobó que las 10 tarjetas Pokémon cargaron correctamente con su nombre, imagen y descripción. Al terminar la prueba, se detuvo y limpió el entorno ejecutando:

```powershell
docker compose down
```

## 9. Resultados esperados:

Al acceder a `http://localhost:8080` con el contenedor en ejecución, la aplicación servida por Nginx cargó correctamente los recursos compilados de React, leyó el endpoint configurado `https://pokeapi.co/api/v2` y renderizó **10 tarjetas Pokémon**. Cada tarjeta presentó su número de Pokédex, nombre, tipos y imagen oficial.

![Figura 9-1.](img/image.png)

**Figura 9-1.** Vista de las 10 tarjetas Pokémon cargadas desde el contenedor Nginx.

## 10. Bibliografía

- Meta Platforms, Inc. (2025). *React Reference Overview*. React Documentation. https://react.dev/reference/react
- NGINX, Inc. (2025). *Serving Static Content*. NGINX Documentation. https://docs.nginx.com/nginx/admin-guide/web-server/serving-static-content/
- PokeAPI. (2025). *The RESTful Pokémon API (v2 Documentation)*. https://pokeapi.co/docs/v2
- You, E., & Vite Contributors. (2025). *Env Variables and Modes*. Vite Documentation. https://vite.dev/guide/env-and-mode
