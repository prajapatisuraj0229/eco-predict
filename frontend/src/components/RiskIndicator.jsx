import React from "react";

const RiskIndicator = ({ category }) => {
  let badgeClass = "badge-info";
  let description = "Undetermined Risk";

  switch (category) {
    case "Low":
      badgeClass = "badge-success";
      description = "Low Environmental Risk";
      break;
    case "Moderate":
      badgeClass = "badge-info";
      description = "Moderate Air Quality Warning";
      break;
    case "Sensitive":
      badgeClass = "badge-warning";
      description = "Risk for Sensitive Demographics";
      break;
    case "High":
      badgeClass = "badge-danger";
      description = "Hazardous Climate Warning";
      break;
    default:
      break;
  }

  return (
    <div className="risk-indicator-box">
      <span className={`badge ${badgeClass}`}>{category || "Unknown"}</span>
      <span className="risk-description-text">{description}</span>
    </div>
  );
};

export default RiskIndicator;
