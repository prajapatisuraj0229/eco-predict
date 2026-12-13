from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from app.routes.forecast import router as forecast_router
from app.services.forecast_service import forecast_service
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
  # Startup operations
  print("Application startup")
  forecast_service.load_model()
  yield
  # Shutdown operations

app = FastAPI(
  title="ecoPredict ML Service",
  description="Machine Learning service for ecological predictions",
  version="1.0.0",
  lifespan=lifespan
)

# CORS middleware
app.add_middleware(
  CORSMiddleware,
  allow_origins=["http://localhost:5173"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)

# Custom exception handler for validation errors to return 400 Bad Request
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request, exc):
  return JSONResponse(
    status_code=status.HTTP_400_BAD_REQUEST,
    content={"detail": exc.errors(), "message": "Validation failed"}
  )

@app.get("/")
def read_root():
  return {"message": "Welcome to ecoPredict ML Service"}

@app.get("/health")
def health_check():
  return {"status": "UP", "service": "ml-service"}

# Include predictive routes
app.include_router(forecast_router)
