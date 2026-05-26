# MiniPaasTest

MiniPaasTest is a modern Notes Application developed for demonstrating the deployment capabilities of the Mini-PaaS platform.

## Features

- Node.js + Express
- SQLite database
- Docker support
- Dynamic frontend
- Health monitoring
- Deployment metadata

## Run Locally

```bash
npm install
npm start
```

## Docker

```bash
docker build -t minipaas-test .
docker run -p 8080:80 minipaas-test
```