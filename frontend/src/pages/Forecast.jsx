import React, { useState, useEffect, useContext } from "react";
import { Line } from "react-chartjs-2";
import { getForecastHistory, generateForecast } from "../services/forecastService";
import { AppContext } from "../contexts/AppContext";
import ForecastCard from "../components/ForecastCard";
import RiskIndicator from "../components/RiskIndicator";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Forecast = () => {
  const { liveData } = useContext(AppContext);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Manual form states autofilled with latest telemetry if available
  const latestTelemetry = liveData[0] || {};
  const [formData, setFormData] = useState({
    temperature: 30,
    humidity: 68,
    airQuality: 85,
    latitude: 26.1,
    longitude: 87.9,
    sensorCode: "ESP32_001"
  });

  // Autofill form once liveData is loaded
  useEffect(() => {
    if (liveData.length > 0) {
      const latest = liveData[0];
      setFormData({
        temperature: latest.temperature || 30,
        humidity: latest.humidity || 68,
        airQuality: latest.airQuality || 85,
        latitude: latest.sensorId?.location?.lat || 26.1,
        longitude: latest.sensorId?.location?.lng || 87.9,
        sensorCode: latest.sensorId?.sensorCode || "ESP32_001"
      });
    }
  }, [liveData]);

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getForecastHistory();
      setHistory(data);
    } catch (err) {
      console.error("Error loading forecast history:", err);
      setError("Failed to fetch forecast logs. Ensure uvicorn ML and Express servers are running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value === "" ? "" : Number(value)
    }));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      
      // Perform validation check
      if (
        formData.temperature === "" ||
        formData.humidity === "" ||
        formData.airQuality === "" ||
        formData.latitude === "" ||
        formData.longitude === ""
      ) {
        throw new Error("All fields must be filled out");
      }
      if (
        formData.temperature < 0 ||
        formData.humidity < 0 ||
        formData.airQuality < 0 ||
        formData.latitude < 0 ||
        formData.longitude < 0
      ) {
        throw new Error("Negative values are rejected");
      }

      await generateForecast(formData);
      // Reload history logs to display new forecast
      const updatedHistory = await getForecastHistory();
      setHistory(updatedHistory);
    } catch (err) {
      console.error("Error generating forecast:", err);
      setError(err.response?.data?.error || err.message || "Failed to generate forecast.");
    } finally {
      setLoading(false);
    }
  };

  // Setup prediction chart (last 20 entries)
  const reversedHistory = [...history].slice(0, 20).reverse();
  const chartLabels = reversedHistory.map((item) => {
    const date = new Date(item.generatedAt);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  });

  const chartData = {
    labels: chartLabels,
    datasets: [
      {
        label: "Predicted AQI",
        data: reversedHistory.map((item) => item.predictedAQI),
        borderColor: "#a855f7", // Purple
        backgroundColor: "rgba(168, 85, 247, 0.1)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#9333ea",
        pointRadius: 4
      },
      {
        label: "Risk Score",
        data: reversedHistory.map((item) => item.riskScore),
        borderColor: "#f97316", // Orange
        backgroundColor: "rgba(249, 115, 22, 0.05)",
        fill: false,
        tension: 0.4,
        pointBackgroundColor: "#ea580c",
        pointRadius: 4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#94a3b8" }
      }
    },
    scales: {
      x: {
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: { color: "#64748b" }
      },
      y: {
        grid: { color: "rgba(255, 255, 255, 0.05)" },
        ticks: { color: "#64748b" }
      }
    }
  };

  // Get current forecast metrics from top of history
  const current = history[0] || {};
  
  // Categorize colors
  let riskType = "info";
  if (current.category === "High") riskType = "danger";
  else if (current.category === "Sensitive") riskType = "warning";
  else if (current.category === "Low") riskType = "success";

  return (
    <div className="forecast-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Ecological Predictions</h1>
          <p className="page-subtitle">Real-time model inferences and environmental risk diagnostics</p>
        </div>
        <button className="btn-refresh" onClick={loadHistory} disabled={loading}>
          {loading ? "Syncing..." : "Sync Logs"}
        </button>
      </div>

      {error && (
        <div className="error-alert" style={{ marginBottom: "20px" }}>
          <span className="error-icon">⚠️</span>
          <span className="state-text">{error}</span>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="metrics-grid">
        <ForecastCard
          title="Predicted AQI"
          value={current.predictedAQI}
          unit="AQI"
          icon="🔮"
          statusType={riskType}
        />
        <ForecastCard
          title="Confidence Score"
          value={current.confidence}
          unit=""
          icon="🎯"
          statusType={riskType}
        />
        <ForecastCard
          title="Risk Index"
          value={current.riskScore}
          unit="Score"
          icon="📊"
          statusType={riskType}
        />
        <div className={`metric-card border-glow-${riskType}`} style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span className="metric-title" style={{ marginBottom: "8px" }}>Threat Assessment</span>
          <RiskIndicator category={current.category} />
        </div>
      </div>

      {/* Main Grid: Form and Chart */}
      <div className="forecast-grid">
        <div className="forecast-chart-card shadow-card" style={{ height: "360px" }}>
          <h3 className="card-heading">Model Inferences Stream</h3>
          <div className="chart-canvas-wrapper" style={{ height: "260px" }}>
            {history.length > 0 ? (
              <Line data={chartData} options={chartOptions} />
            ) : (
              <div className="dashboard-state-container" style={{ minHeight: "200px" }}>
                <p className="state-text">No forecast trend logs found.</p>
              </div>
            )}
          </div>
        </div>

        {/* Generate Form */}
        <div className="forecast-status-card">
          <h3 className="card-heading" style={{ marginBottom: "16px" }}>Manual Simulation Form</h3>
          <form onSubmit={handleGenerate} className="manual-forecast-form">
            <div className="form-group" style={{ marginBottom: "12px" }}>
              <label className="form-label" style={{ display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "4px" }}>Temperature (°C)</label>
              <input
                type="number"
                name="temperature"
                className="form-input"
                style={{ width: "100%", background: "#1e293b", border: "1px solid var(--border-color)", borderRadius: "8px", padding: "8px", color: "#fff" }}
                value={formData.temperature}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: "12px" }}>
              <label className="form-label" style={{ display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "4px" }}>Humidity (%)</label>
              <input
                type="number"
                name="humidity"
                className="form-input"
                style={{ width: "100%", background: "#1e293b", border: "1px solid var(--border-color)", borderRadius: "8px", padding: "8px", color: "#fff" }}
                value={formData.humidity}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: "12px" }}>
              <label className="form-label" style={{ display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "4px" }}>Current AQI</label>
              <input
                type="number"
                name="airQuality"
                className="form-input"
                style={{ width: "100%", background: "#1e293b", border: "1px solid var(--border-color)", borderRadius: "8px", padding: "8px", color: "#fff" }}
                value={formData.airQuality}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: "12px" }}>
              <label className="form-label" style={{ display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "4px" }}>Latitude</label>
              <input
                type="number"
                step="any"
                name="latitude"
                className="form-input"
                style={{ width: "100%", background: "#1e293b", border: "1px solid var(--border-color)", borderRadius: "8px", padding: "8px", color: "#fff" }}
                value={formData.latitude}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: "16px" }}>
              <label className="form-label" style={{ display: "block", fontSize: "12px", color: "#94a3b8", marginBottom: "4px" }}>Longitude</label>
              <input
                type="number"
                step="any"
                name="longitude"
                className="form-input"
                style={{ width: "100%", background: "#1e293b", border: "1px solid var(--border-color)", borderRadius: "8px", padding: "8px", color: "#fff" }}
                value={formData.longitude}
                onChange={handleInputChange}
                required
              />
            </div>
            <button type="submit" className="btn-retry" style={{ width: "100%", marginTop: "0" }} disabled={loading}>
              {loading ? "Generating..." : "Generate Forecast"}
            </button>
          </form>
        </div>
      </div>

      {/* History Table */}
      <div className="table-section shadow-card">
        <div className="table-header">
          <h3 className="table-title">Forecasting Registers History</h3>
          <span className="table-subtitle">Showing all saved forecasting predictions</span>
        </div>
        <div className="table-wrapper">
          <table className="telemetry-table">
            <thead>
              <tr>
                <th>Generated At</th>
                <th>Source Node</th>
                <th>Predicted AQI</th>
                <th>Risk Score</th>
                <th>Confidence</th>
                <th>Risk Class</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, index) => {
                const date = new Date(item.generatedAt);
                const timeStr = date.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit"
                });
                const dateStr = date.toLocaleDateString();

                let rowBadge = "badge-info";
                if (item.category === "High") rowBadge = "badge-danger";
                else if (item.category === "Sensitive") rowBadge = "badge-warning";
                else if (item.category === "Low") rowBadge = "badge-success";

                return (
                  <tr key={item._id || index}>
                    <td>
                      <div className="timestamp-cell">
                        <span className="time-part">{timeStr}</span>
                        <span className="date-part">{dateStr}</span>
                      </div>
                    </td>
                    <td className="sensor-code-cell">{item.sensorId?.sensorCode || "Manual Simulation"}</td>
                    <td>{item.predictedAQI} AQI</td>
                    <td>{item.riskScore}</td>
                    <td>{(item.confidence * 100).toFixed(0)}%</td>
                    <td>
                      <span className={`badge ${rowBadge}`}>{item.category}</span>
                    </td>
                  </tr>
                );
              })}
              {history.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "30px", color: "var(--text-secondary)" }}>
                    No predictions stored yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Forecast;
