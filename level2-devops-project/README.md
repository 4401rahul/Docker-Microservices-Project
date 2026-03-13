
# 🚀 DevOps Microservices Monitoring Project

A complete **containerized microservices architecture** built using **Docker Compose**, featuring a frontend, backend API, reverse proxy, caching, database, and monitoring stack.

This project demonstrates **real-world DevOps architecture patterns** such as service orchestration, reverse proxy routing, caching, database connectivity, and monitoring.

---

# 📌 Architecture Overview

```
User (Browser)
      │
      ▼
Nginx Reverse Proxy
      │
      ├── Frontend Container (Nginx Static Website)
      │
      └── Backend Container (Node.js API)
             │
             ├── Redis (Caching Layer)
             └── PostgreSQL (Database)

Monitoring Stack
 ├── Prometheus (Metrics Collection)
 └── Grafana (Visualization Dashboard)
```

---

# ⚙️ Tech Stack

| Component        | Technology             |
| ---------------- | ---------------------- |
| Frontend         | Nginx (Static Web App) |
| Backend          | Node.js + Express      |
| Reverse Proxy    | Nginx                  |
| Database         | PostgreSQL             |
| Cache            | Redis                  |
| Monitoring       | Prometheus             |
| Visualization    | Grafana                |
| Containerization | Docker                 |
| Orchestration    | Docker Compose         |

---

# 📂 Project Structure

```
level2-devops-project
│
├── backend
│   ├── server.js
│   └── package.json
│
├── frontend
│   └── index.html
│
├── nginx
│   └── nginx.conf
│
├── postgres
│
├── redis
│
├── monitoring
│   ├── prometheus
│   │   └── prometheus.yml
│   └── grafana
│
├── docker-compose.yml
└── README.md
```

---

# 🐳 Services

### Frontend

Static web interface served using **Nginx container**.

### Backend API

Node.js application that:

* Serves API responses
* Connects to Redis
* Connects to PostgreSQL
* Exposes Prometheus metrics

### Redis

Used for **caching visit counter** to demonstrate backend caching.

### PostgreSQL

Relational database container for backend persistence.

### Nginx Reverse Proxy

Routes traffic from browser to services.

Routes:

```
/      → Frontend
/api   → Backend
```

### Prometheus

Collects application metrics from:

```
/metrics
```

### Grafana

Visualizes monitoring metrics from Prometheus.

---

# 🚀 Running the Project

## 1️⃣ Clone the Repository

```
git clone https://github.com/4401rahul/Docker-Microservices-Project.git
cd Docker-Microservices-Project
```

---

## 2️⃣ Start the Containers

```
docker compose up -d
```

---

## 3️⃣ Verify Running Containers

```
docker ps
```

Expected containers:

```
frontend
backend
reverse-proxy
postgres-db
redis-cache
prometheus
grafana
```

---

# 🌐 Access the Application

| Service     | URL                   |
| ----------- | --------------------- |
| Frontend    | http://SERVER-IP      |
| Backend API | http://SERVER-IP/api  |
| Prometheus  | http://SERVER-IP:9090 |
| Grafana     | http://SERVER-IP:3001 |

---

# 📊 Monitoring

### Prometheus Metrics

Backend exposes metrics at:

```
/metrics
```

Prometheus scrapes metrics from:

```
backend:5000
```

---

### Grafana Login

```
Username: admin
Password: admin
```

Create a dashboard and connect it to Prometheus as the data source.

---

# 🔧 Example API Response

```
Hello from Backend 🚀 Visits: 1
Hello from Backend 🚀 Visits: 2
Hello from Backend 🚀 Visits: 3
```

This demonstrates **Redis caching functionality**.

---

# 🛠 DevOps Concepts Demonstrated

* Docker containerization
* Docker Compose orchestration
* Reverse proxy routing
* Microservices architecture
* Redis caching layer
* PostgreSQL containerized database
* Prometheus monitoring
* Grafana visualization
* Service-to-service networking
* Metrics exposure

---

# 📈 Possible Improvements

Future enhancements could include:

* Kubernetes deployment
* CI/CD pipeline with GitHub Actions or Jenkins
* Load balancing
* SSL/TLS with Let's Encrypt
* Centralized logging (ELK / Loki)
* Auto-scaling containers

---

# 👨‍💻 By Rahul Joshi

DevOps Microservices Project
Built for learning **Docker, microservices architecture, and monitoring stack integration.**
