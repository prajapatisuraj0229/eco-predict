# ecoPredict 🌍📈

`ecoPredict` is a production-ready, multi-component architecture (MCA) platform designed for ecological monitoring, IoT sensor integration, and real-time machine learning predictions.

---

## 🏗️ Architecture Overview

The system consists of the following components:

- **Frontend (`/frontend`)**: A modern React + Vite application leveraging Leaflet maps for geographic visualization, Chart.js for data visualization, and responsive design.
- **Backend (`/backend`)**: A robust Node.js Express server configured with MongoDB (via Mongoose), WebSockets for real-time dashboard updates, and MQTT integration for IoT data ingestion.
- **ML Service (`/ml-service`)**: A Python FastAPI service hosting predictive models, handling data processing, and serving real-time inference endpoints.
- **IoT (`/iot`)**: Edge/IoT simulation scripts and configurations for mock data streaming.
- **Docs (`/docs`)**: Project documentation, API specs, and architecture diagrams.
- **Deployment (`/deployment`)**: Configuration files for containerization, orchestration, and hosting (e.g., Docker Compose, Kubernetes, and environment files).

---

## 📂 Project Structure

```text
ecoPredict/
├── frontend/             # React + Vite Client Application
├── backend/              # Node.js Express Server
├── ml-service/           # Python FastAPI Machine Learning Service
├── iot/                  # IoT / Edge device simulation & scripts
├── docs/                 # Documentation and Diagrams
└── deployment/           # Deployment & Containerization configurations
```

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Python](https://www.python.org/) (v3.10+)
- [Docker](https://www.docker.com/) (Optional)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)

### Setup Instructions

Refer to the individual component README files for specific setup instructions:
1. **Backend**: [backend/README.md](file:///c:/projects/ecoPredict/backend/README.md)
2. **Frontend**: [frontend/README.md](file:///c:/projects/ecoPredict/frontend/README.md)
3. **ML Service**: [ml-service/README.md](file:///c:/projects/ecoPredict/ml-service/README.md)

---

## 🛡️ License

This project is licensed under the MIT License.
