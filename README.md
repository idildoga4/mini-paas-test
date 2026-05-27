# MiniPaasTest

Modern Mini-PaaS showcase application.

## Features

- Node.js + Express
- SQLite database
- Login system
- Deployment history
- Health monitoring
- Docker support
- REST API
- Live statistics

## Login

```txt
admin
admin123
```

## Run

```bash
npm install
npm start
```

## Docker

```bash
docker build -t minipaas-test .

docker run -p 8080:80 \
-v notes-data:/app/database \
-e ENV=production \
-e APP_VERSION=3.0.0 \
minipaas-test
```