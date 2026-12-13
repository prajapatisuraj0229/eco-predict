from fastapi import APIRouter, HTTPException, status
from app.schemas.forecast_schema import ForecastRequest, ForecastResponse
from app.services.forecast_service import forecast_service

router = APIRouter()

@router.post("/predict", response_model=ForecastResponse)
def predict(request: ForecastRequest):
  try:
    pred_aqi, risk_score, confidence = forecast_service.predict_aqi(
      temperature=request.temperature,
      humidity=request.humidity,
      airQuality=request.airQuality,
      hour=request.hour,
      latitude=request.latitude,
      longitude=request.longitude
    )
    return ForecastResponse(
      predictedAQI=pred_aqi,
      riskScore=risk_score,
      confidence=confidence
    )
  except Exception as e:
    raise HTTPException(
      status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
      detail=str(e)
    )

@router.get("/model/status")
def model_status():
  if forecast_service.model is not None:
    return {"model": "ready"}
  else:
    return {"model": "not_loaded"}
