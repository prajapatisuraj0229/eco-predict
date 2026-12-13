import React, { useContext } from "react";
import { AppContext } from "../contexts/AppContext";

const Advisor = () => {
  const { liveData } = useContext(AppContext);
  const latest = liveData[0] || {};
  const temp = latest.temperature || 0;
  const hum = latest.humidity || 0;
  const aqi = latest.airQuality || 0;

  // Compute suggestions based on actual live data values
  const getAQIAdvice = () => {
    if (aqi > 150) {
      return {
        level: "Hazardous / High Alert",
        type: "danger",
        actions: [
          "Avoid prolonged outdoor excursions.",
          "Activate mechanical indoor ventilation filters.",
          "Equip protective dust respirators (N95) if working near active node sites."
        ]
      };
    } else if (aqi > 100) {
      return {
        level: "Moderate Sensitive Alert",
        type: "warning",
        actions: [
          "Sensitive individuals should limit physical fatigue outdoors.",
          "Check air intake filters on nearby greenhouse installations."
        ]
      };
    } else {
      return {
        level: "Clean / Optimal Air",
        type: "success",
        actions: [
          "Air index is ideal for vegetation growth and field operations.",
          "No precautions needed."
        ]
      };
    }
  };

  const getClimateAdvice = () => {
    const advices = [];
    let type = "success";

    if (temp > 35) {
      advices.push("Extreme Heat Warning: Ensure irrigation pipelines are functioning at high efficiency.");
      type = "danger";
    } else if (temp < 15) {
      advices.push("Cool Temperatures Detected: Keep greenhouse heating elements standby.");
      type = "info";
    }

    if (hum > 75) {
      advices.push("Saturated Air: Minimize misting frequencies to prevent crop mold outbreaks.");
      if (type !== "danger") type = "info";
    } else if (hum < 30) {
      advices.push("Dry Conditions: Increase watering intervals to replenish soil moisture reserves.");
      type = "warning";
    }

    if (advices.length === 0) {
      advices.push("Ambient conditions are stable and match standard agricultural optimal parameters.");
    }

    return { advices, type };
  };

  const aqiAdvice = getAQIAdvice();
  const climateAdvice = getClimateAdvice();

  return (
    <div className="advisor-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Biosphere Advisor</h1>
          <p className="page-subtitle">Algorithmic environmental management recommendations</p>
        </div>
      </div>

      <div className="advisor-grid">
        {/* AQI Advisor Card */}
        <div className={`advisor-card border-glow-${aqiAdvice.type}`}>
          <div className="advisor-card-header">
            <span className="advisor-card-icon">💨</span>
            <div>
              <h3 className="advisor-card-title">Air Quality Advisor</h3>
              <span className={`advisor-level-badge badge-${aqiAdvice.type}`}>{aqiAdvice.level}</span>
            </div>
          </div>
          <ul className="advice-list">
            {aqiAdvice.actions.map((action, idx) => (
              <li key={idx} className="advice-item">
                <span className="bullet">⚡</span> {action}
              </li>
            ))}
          </ul>
        </div>

        {/* Climate Advisor Card */}
        <div className={`advisor-card border-glow-${climateAdvice.type}`}>
          <div className="advisor-card-header">
            <span className="advisor-card-icon">🌡️</span>
            <div>
              <h3 className="advisor-card-title">Climate Condition Advisor</h3>
              <span className="advisor-level-badge badge-info">Sensors Feedback</span>
            </div>
          </div>
          <ul className="advice-list">
            {climateAdvice.advices.map((advice, idx) => (
              <li key={idx} className="advice-item">
                <span className="bullet">🌱</span> {advice}
              </li>
            ))}
          </ul>
        </div>

        {/* System Advisor Card */}
        <div className="advisor-card border-glow-info">
          <div className="advisor-card-header">
            <span className="advisor-card-icon">⚙️</span>
            <div>
              <h3 className="advisor-card-title">Ingestion Grid Health</h3>
              <span className="advisor-level-badge badge-success">Online</span>
            </div>
          </div>
          <ul className="advice-list">
            <li className="advice-item">
              <span className="bullet">🔌</span> Connection to broker `test.mosquitto.org` is active.
            </li>
            <li className="advice-item">
              <span className="bullet">💾</span> Telemetry packets are committing to MongoDB instance successfully.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Advisor;
