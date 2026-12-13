import numpy as np
import pandas as pd
import os
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib

DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "sample_environment.csv")
MODEL_PATH = os.path.join(os.path.dirname(__file__), "rf_model.pkl")

def generate_sample_data():
    np.random.seed(42)
    n_rows = 500
    
    temperatures = np.random.uniform(15, 45, n_rows)
    humidities = np.random.uniform(20, 95, n_rows)
    air_qualities = np.random.uniform(20, 300, n_rows)
    hours = np.random.randint(0, 24, n_rows)
    latitudes = np.random.uniform(20, 30, n_rows)
    longitudes = np.random.uniform(75, 90, n_rows)
    
    # Synthetic target futureAQI
    # We want a deterministic baseline + random noise
    noise = np.random.normal(0, 3, n_rows)
    future_aqi = air_qualities * 1.05 + temperatures * 0.45 + (humidities * 0.15) - (hours * 0.05) + noise
    future_aqi = np.clip(future_aqi, 0, 500)
    
    df = pd.DataFrame({
        "temperature": temperatures,
        "humidity": humidities,
        "airQuality": air_qualities,
        "hour": hours,
        "latitude": latitudes,
        "longitude": longitudes,
        "futureAQI": future_aqi
    })
    
    os.makedirs(os.path.dirname(DATA_PATH), exist_ok=True)
    df.to_csv(DATA_PATH, index=False)
    print(f"Sample dataset generated at {DATA_PATH}")
    return df

def train_model():
    print("Starting model training...")
    if not os.path.exists(DATA_PATH):
        df = generate_sample_data()
    else:
        df = pd.read_csv(DATA_PATH)
        
    X = df[["temperature", "humidity", "airQuality", "hour", "latitude", "longitude"]]
    y = df["futureAQI"]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    
    print(f"MAE: {mae:.4f}")
    print(f"RMSE: {rmse:.4f}")
    print(f"R²: {r2:.4f}")
    
    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    joblib.dump(model, MODEL_PATH)
    print(f"Model saved to {MODEL_PATH}")
    return mae, rmse, r2

if __name__ == "__main__":
    train_model()
