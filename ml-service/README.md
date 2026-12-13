# ecoPredict ML Service 🤖📈

FastAPI service handling machine learning model training, pipelines, and real-time ecological prediction APIs.

## 🚀 Getting Started

### 📋 Prerequisites

- Python 3.10 or higher
- virtualenv or pipenv

### ⚙️ Local Setup

1. **Create and Activate Virtual Environment:**
   ```bash
   python -m venv .venv
   # Windows (PowerShell):
   .venv\Scripts\Activate.ps1
   # Unix/macOS:
   source .venv/bin/activate
   ```

2. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run Dev Server:**
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

4. **Verify Health:**
   Visit [http://localhost:8000/health](http://localhost:8000/health) or check the API Docs at [http://localhost:8000/docs](http://localhost:8000/docs).
