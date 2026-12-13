import React, { useContext } from "react";
import { AppContext } from "../contexts/AppContext";
import SensorCard from "../components/SensorCard";
import LiveChart from "../components/LiveChart";

const Dashboard = () => {
  const { liveData, loading, error, refreshData } = useContext(AppContext);

  // Loading state
  if (loading && liveData.length === 0) {
    return (
      <div className="dashboard-state-container">
        <div className="loader"></div>
        <p className="state-text">Fetching real-time environmental telemetry...</p>
      </div>
    );
  }

  // Error state
  if (error && liveData.length === 0) {
    return (
      <div className="dashboard-state-container">
        <div className="error-alert">
          <span className="error-icon">⚠️</span>
          <p className="state-text">{error}</p>
          <button className="btn-retry" onClick={refreshData}>
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  // No data state
  if (liveData.length === 0) {
    return (
      <div className="dashboard-state-container">
        <div className="no-data-alert">
          <span className="no-data-icon">📭</span>
          <p className="state-text">No environmental sensor readings ingested yet.</p>
          <p className="substate-text">Start your MQTT publisher to see real-time updates.</p>
          <button className="btn-retry" onClick={refreshData}>
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  // Extract latest metrics
  const latest = liveData[0] || {};
  const temp = latest.temperature;
  const hum = latest.humidity;
  const aqi = latest.airQuality;

  // Temperature Status
  let tempStatus = "Optimal";
  let tempType = "success";
  if (temp < 15) {
    tempStatus = "Cool";
    tempType = "info";
  } else if (temp > 35) {
    tempStatus = "High Heat";
    tempType = "danger";
  }

  // Humidity Status
  let humStatus = "Comfortable";
  let humType = "success";
  if (hum < 30) {
    humStatus = "Dry";
    humType = "warning";
  } else if (hum > 70) {
    humStatus = "High Humidity";
    humType = "info";
  }

  // AQI Status
  let aqiStatus = "Good";
  let aqiType = "success";
  if (aqi > 300) {
    aqiStatus = "Hazardous";
    aqiType = "danger";
  } else if (aqi > 150) {
    aqiStatus = "Unhealthy";
    aqiType = "danger";
  } else if (aqi > 100) {
    aqiStatus = "Sensitive Alert";
    aqiType = "warning";
  } else if (aqi > 50) {
    aqiStatus = "Moderate";
    aqiType = "info";
  }

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Ecological Overview</h1>
          <p className="page-subtitle">Real-time biosphere telemetry diagnostics</p>
        </div>
        <button className="btn-refresh" onClick={refreshData} disabled={loading}>
          {loading ? "Refreshing..." : "Sync Now"}
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="metrics-grid">
        <SensorCard
          title="Temperature"
          value={temp}
          unit="°C"
          icon="🌡️"
          status={tempStatus}
          statusType={tempType}
        />
        <SensorCard
          title="Humidity"
          value={hum}
          unit="%"
          icon="💧"
          status={humStatus}
          statusType={humType}
        />
        <SensorCard
          title="Air Quality"
          value={aqi}
          unit="AQI"
          icon="💨"
          status={aqiStatus}
          statusType={aqiType}
        />
        <SensorCard
          title="Ingestion Node"
          value={latest.sensorId?.sensorCode || "None"}
          unit=""
          icon="📡"
          status="Operational"
          statusType="success"
        />
      </div>

      {/* Chart Section */}
      <div className="chart-section shadow-card">
        <LiveChart dataPoints={liveData} />
      </div>

      {/* Recent Telemetry Table */}
      <div className="table-section shadow-card">
        <div className="table-header">
          <h3 className="table-title">Recent Sensor Readings Log</h3>
          <span className="table-subtitle">Showing last {liveData.length} records</span>
        </div>
        <div className="table-wrapper">
          <table className="telemetry-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Sensor Code</th>
                <th>Temperature</th>
                <th>Humidity</th>
                <th>Air Quality</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {liveData.map((reading) => {
                const date = new Date(reading.timestamp);
                const timeStr = date.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit"
                });
                const dateStr = date.toLocaleDateString();

                // Compute color tag for AQI
                let badgeClass = "badge-success";
                if (reading.airQuality > 150) badgeClass = "badge-danger";
                else if (reading.airQuality > 100) badgeClass = "badge-warning";
                else if (reading.airQuality > 50) badgeClass = "badge-info";

                return (
                  <tr key={reading._id}>
                    <td>
                      <div className="timestamp-cell">
                        <span className="time-part">{timeStr}</span>
                        <span className="date-part">{dateStr}</span>
                      </div>
                    </td>
                    <td className="sensor-code-cell">{reading.sensorId?.sensorCode || "ESP32_001"}</td>
                    <td>{reading.temperature}°C</td>
                    <td>{reading.humidity}%</td>
                    <td>
                      <span className={`badge ${badgeClass}`}>{reading.airQuality} AQI</span>
                    </td>
                    <td>
                      <span className="live-status-dot"></span>
                      <span className="live-status-text">Recorded</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;