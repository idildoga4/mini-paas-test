# MiniPaasTest

MiniPaasTest is a lightweight Flask-based demo application developed to validate the deployment capabilities of the Mini-PaaS platform.

## Features

- Dockerized deployment
- Health check endpoint
- Environment variable support
- Deployment dashboard
- Container monitoring information

## Endpoints

### Main Application

`/`

Displays the deployment dashboard.

### Health Check

`/health`

Returns JSON health information.

### Application Information

`/api/info`

Returns detailed application and container information.

---

## Run Locally

### Build Docker Image

```bash
docker build -t minipaas-test .
```

### Run Container

```bash
docker run -p 8080:80 \
-e ENV=production \
-e APP_VERSION=2.0.0 \
minipaas-test
```

---

## Environment Variables

| Variable      | Description             |
| ------------- | ----------------------- |
| ENV           | Application environment |
| APP_VERSION   | Application version     |
| PORT          | Container port          |