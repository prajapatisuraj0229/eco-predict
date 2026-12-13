import React from "react";

const SensorCard = ({ title, value, unit, icon, status, statusType }) => {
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
      {status && (
        <div className={`metric-footer status-${statusType || "info"}`}>
          <span className="status-indicator-dot"></span>
          <span className="metric-status-text">{status}</span>
        </div>
      )}
    </div>
  );
};

export default SensorCard;
