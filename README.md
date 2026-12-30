# Inventario Express

Aplicación web de inventario (Node.js + Express) con pipeline de Jenkins.

## Endpoints
- `GET /` respuesta base
- `GET /health` estado del sistema
- `GET /products` productos de ejemplo

## Ejecución local
    npm ci
    npm test
    npm start

## Docker
    docker build -t inventario-express:local .
    docker run --rm -p 3000:3000 inventario-express:local

## Jenkins local
    cd jenkins
    docker compose up -d --build

Abrir http://localhost:8080 y crear un job Pipeline "from SCM" apuntando a este repositorio.
