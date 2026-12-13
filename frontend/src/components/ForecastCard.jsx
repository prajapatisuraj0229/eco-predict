import React from "react";

const ForecastCard = ({ title, value, unit, icon, statusType }) => {
  return (
    <div className={`metric-card border-glow-${statusType || "info"}`}>
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        <span className="metric-icon">{icon}</span>
      </div>
      <div className="metric-value-container">
        <span className="metric-value">{value !== undefined ? value : "--"}</span>
        <span className="metric-unit">{unit}</span>
      </div>
    </div>
  );
};

export default ForecastCard;
