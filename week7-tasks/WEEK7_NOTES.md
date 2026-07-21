# Week 7 — DevOps, Docker, Cloud and GenAI Fundamentals

## 1. Docker Fundamentals

### Key Concepts

| Term | Definition |
|---|---|
| **Image** | Read-only blueprint for a container (like a class in OOP) |
| **Container** | Running instance of an image (like an object) |
| **Dockerfile** | Script that defines how to build an image |
| **Registry** | Storage for images (Docker Hub, AWS ECR, GCR) |
| **Volume** | Persistent storage that survives container restarts |
| **Network** | Virtual bridge letting containers talk to each other by name |

### Essential Commands

```bash
# Build an image from a Dockerfile
docker build -t myapp:1.0 .

# Run a container (-d = detached/background, -p = port mapping)
docker run -d -p 3000:80 --name myapp myapp:1.0

# List running containers
docker ps

# View logs
docker logs myapp

# Stop and remove a container
docker stop myapp && docker rm myapp

# List all images
docker images

# Remove an image
docker rmi myapp:1.0

# Execute a command inside a running container (interactive shell)
docker exec -it myapp sh

# Push image to Docker Hub
docker login
docker tag myapp:1.0 username/myapp:1.0
docker push username/myapp:1.0
```

### Multi-Stage Build Explained

```dockerfile
# Stage 1: Build (uses 1 GB Node image)
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build           # produces /app/build/

# Stage 2: Serve (uses 25 MB nginx image)
FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80
```

**Why**: Final image only contains nginx + static files (25 MB), not Node.js (900 MB).

---

## 2. Docker Compose

Docker Compose manages **multi-container applications** with a single YAML file.

```bash
# Start all services (builds images if needed)
docker compose up --build

# Start in background
docker compose up -d

# View logs of all services
docker compose logs -f

# Stop all containers
docker compose down

# Stop and remove volumes (wipes data)
docker compose down -v
```

---

## 3. CI/CD Fundamentals

### What is CI/CD?

```
Developer pushes code
        ↓
CI (Continuous Integration)
  ✓ Run unit tests
  ✓ Build the app
  ✓ Run static analysis (SonarQube)
        ↓
CD (Continuous Delivery)
  ✓ Build Docker image
  ✓ Push to registry
  ✓ Deploy to staging
        ↓
CD (Continuous Deployment)
  ✓ Deploy to production (automated)
```

### GitHub Actions Key Concepts

| Term | Meaning |
|---|---|
| **Workflow** | Automated process defined in `.github/workflows/*.yml` |
| **Job** | A set of steps that run on the same machine |
| **Step** | Individual task (run a command, use an action) |
| **Action** | Reusable step from GitHub Marketplace |
| **Runner** | Machine that executes jobs (ubuntu-latest, etc.) |
| **Secret** | Encrypted variable stored in GitHub settings |
| **Artifact** | Files passed between jobs |

---

## 4. Cloud Fundamentals

### Cloud Service Models

```
┌─────────────────────────────────────────────────────┐
│  SaaS — Software as a Service                       │
│  (Gmail, Salesforce, GitHub)                        │
│  You manage: nothing                                │
├─────────────────────────────────────────────────────┤
│  PaaS — Platform as a Service                       │
│  (Heroku, AWS Elastic Beanstalk, Azure App Service) │
│  You manage: your code                              │
├─────────────────────────────────────────────────────┤
│  IaaS — Infrastructure as a Service                 │
│  (AWS EC2, Azure VM, GCP Compute Engine)            │
│  You manage: OS, runtime, code                      │
└─────────────────────────────────────────────────────┘
```

### Deploying a React App to Cloud (AWS S3 + CloudFront)

```bash
# 1. Build the React app
npm run build

# 2. Create S3 bucket and enable static website hosting
aws s3 mb s3://my-react-app

# 3. Upload build output to S3
aws s3 sync build/ s3://my-react-app --delete

# 4. CloudFront distribution caches and serves via CDN globally
# Configure in AWS Console: CloudFront → Create Distribution → S3 origin
```

### Deploying Spring Boot to Cloud (AWS EC2)

```bash
# 1. Package the Spring Boot app
mvn clean package -DskipTests

# 2. Copy jar to EC2
scp target/app.jar ec2-user@<IP>:~/

# 3. SSH into EC2 and run
ssh ec2-user@<IP>
java -jar app.jar --spring.profiles.active=prod

# Or run as a Docker container on EC2
docker run -d -p 80:8080 username/spring-app:latest
```

---

## 5. GenAI Fundamentals

### Key Concepts

| Term | Definition |
|---|---|
| **LLM** | Large Language Model (GPT-4, Claude, Gemini) — trained on vast text data |
| **Prompt** | Input text given to an LLM to generate a response |
| **Token** | Basic unit of text processed by LLMs (~0.75 words) |
| **Fine-tuning** | Re-training an LLM on domain-specific data |
| **RAG** | Retrieval-Augmented Generation — augments LLM with a knowledge base |
| **Embedding** | Numerical vector representation of text for semantic search |
| **Vector DB** | Database storing embeddings (Pinecone, Weaviate, FAISS) |

### GenAI in Java / Spring Boot

```xml
<!-- Spring AI dependency (Spring Boot 3.2+) -->
<dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-openai-spring-boot-starter</artifactId>
    <version>0.8.1</version>
</dependency>
```

```java
// Simple Spring AI chat example
@RestController
public class AiController {

    @Autowired
    private ChatClient chatClient;

    @GetMapping("/ask")
    public String ask(@RequestParam String question) {
        return chatClient.call(question);
    }
}
```

```yaml
# application.yml
spring:
  ai:
    openai:
      api-key: ${OPENAI_API_KEY}
      chat:
        model: gpt-4
```

### GenAI in React (calling OpenAI API)

```jsx
async function askAI(prompt) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }]
    })
  });
  const data = await response.json();
  return data.choices[0].message.content;
}
```

---

## Project Structure Summary

```
week7-devops/
├── .github/
│   └── workflows/
│       └── ci-cd.yml          ← GitHub Actions CI/CD pipeline
├── docker-demo/
│   ├── src/                   ← React app source
│   ├── public/
│   ├── package.json
│   ├── Dockerfile             ← Multi-stage Docker build
│   ├── nginx.conf             ← nginx for React Router
│   └── .dockerignore
└── docker-compose.yml         ← Orchestrates React + Spring Boot + MySQL
```

## How to Run

```bash
# Docker only (React app)
cd docker-demo
docker build -t react-app .
docker run -p 3000:80 react-app
# → open http://localhost:3000

# Full stack with Docker Compose
cd week7-devops
docker compose up --build
# → React:   http://localhost:3000
# → Backend: http://localhost:8080
# → MySQL:   localhost:3306
```
