# Week 7 — DevOps, Docker, Cloud, GenAI

| File | Content |
|------|---------|
| `docker-demo/Dockerfile`               | Multi-stage build: Node → nginx |
| `docker-demo/nginx.conf`               | React Router SPA fallback config |
| `docker-compose.yml`                   | Orchestrates React + Spring Boot + MySQL |
| `.github/workflows/ci-cd.yml`          | Full CI/CD: test → build → Docker push → deploy |
| `WEEK7_NOTES.md`                       | Theory: Docker, CI/CD, Cloud, GenAI concepts + code |

---

## How to Run Docker Demo

```bash
cd week7-devops/docker-demo
docker build -t react-app .
docker run -p 3000:80 react-app
# Open http://localhost:3000

# Or full stack
cd week7-devops
docker compose up --build
```