# User Activity Microservice

A microservice that tracks user activity using an event-driven approach with Kafka, MongoDB, and Node.js. Deployed on Google Kubernetes Engine (GKE).

**Live URL:** `http://34.46.183.95`

---

## How it works

When a user does something (login, logout, etc.), the app sends that event to Kafka. A consumer picks it up and saves it to MongoDB. The API returns immediately without waiting for the save to finish.

```
Client → REST API → Kafka Producer → Kafka Topic → Kafka Consumer → MongoDB
```

---

## Tech Used

- Node.js + Express
- Kafka (KafkaJS)
- MongoDB (Mongoose)
- Docker & Docker Compose
- Kubernetes (GKE)

---

## Run with Docker Compose

```bash
docker-compose up --build
```

App runs on `http://localhost:3000`  
Mongo Express UI on `http://localhost:8081`

---

## Run with Kubernetes (locally)

```bash
kubectl apply -f k8s/mongo-deployment.yaml
kubectl apply -f k8s/zookeeper-deployment.yaml
kubectl apply -f k8s/kafka-deployment.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

App runs on `http://localhost:30000`

---

## Deploy to Google Cloud (GKE)

```bash
# Build and push image to Artifact Registry
docker build -t us-central1-docker.pkg.dev/PROJECT_ID/user-activity-repo/user-activity-app:latest .
docker push us-central1-docker.pkg.dev/PROJECT_ID/user-activity-repo/user-activity-app:latest

# Deploy to GKE
kubectl apply -f k8s/
```

---

## API

### POST /api/logs
```json
{
  "userId": "user123",
  "action": "login"
}
```
Returns `202 Accepted` — the log is queued, not saved yet.

### GET /api/logs
```
GET /api/logs
GET /api/logs?userId=user123
GET /api/logs?action=login
GET /api/logs?page=1&limit=10
```

---

## Environment Variables

```
PORT=3000
MONGO_URI=mongodb://mongo:27017/user-activity
KAFKA_BROKER=kafka:9092
KAFKA_TOPIC=user-activity
KAFKA_GROUP_ID=user-activity-group
```

---

## Architecture Choices

**Why Kafka?**  
Instead of saving directly to MongoDB when a request comes in, I publish the event to Kafka first. This means the API responds instantly without waiting for the database. If MongoDB is slow or down, events stay safely in Kafka and get processed once it's back up.

**Why DDD?**  
I split the code into domain, application, infrastructure, and API layers. The domain layer holds the core `ActivityLog` entity with its validation. The application layer handles use cases. The infrastructure layer deals with MongoDB and Kafka. This makes it easy to swap out any part without touching the rest.

**Why 202 instead of 201?**  
The log isn't saved yet when the API responds — it's just queued in Kafka. So `202 Accepted` is more accurate than `201 Created`.

**Why Kubernetes on GKE?**  
Running everything in Kubernetes means if any pod crashes it automatically restarts. Scaling is just one command. All services talk to each other using internal DNS hostnames like `mongo` and `kafka` which never change.