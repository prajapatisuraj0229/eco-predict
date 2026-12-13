from pydantic import BaseModel, Field

class ForecastRequest(BaseModel):
  temperature: float = Field(..., description="Temperature in Celsius", ge=0)
  humidity: float = Field(..., description="Humidity percentage", ge=0)
  airQuality: float = Field(..., description="Current Air Quality Index (AQI)", ge=0)
  hour: int = Field(..., description="Hour of the day", ge=0, le=23)
  latitude: float = Field(..., description="Latitude coordinate", ge=0)
  longitude: float = Field(..., description="Longitude coordinate", ge=0)

class ForecastResponse(BaseModel):
  predictedAQI: float
  riskScore: int
  confidence: float
