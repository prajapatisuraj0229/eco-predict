import React from "react";
import { Line } from "react-chartjs-2";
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

// Register Chart.js components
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

const LiveChart = ({ dataPoints }) => {
  // Data arrives newest first, reverse so it reads left-to-right chronologically
  const reversedData = [...dataPoints].reverse();

  const labels = reversedData.map((reading) => {
    const date = new Date(reading.timestamp);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  });

  const temperatures = reversedData.map((reading) => reading.temperature);

  const data = {
    labels,
    datasets: [
      {
        label: "Temperature (°C)",
        data: temperatures,
        borderColor: "#06b6d4", // Teal accent
        backgroundColor: "rgba(6, 182, 212, 0.1)", // Fill gradient tint
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#0891b2",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "#0891b2",
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        mode: "index",
        intersect: false,
        backgroundColor: "#1e293b",
        titleColor: "#94a3b8",
        bodyColor: "#f8fafc",
        borderColor: "rgba(255, 255, 255, 0.1)",
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: {
          color: "rgba(255, 255, 255, 0.05)"
        },
        ticks: {
          color: "#64748b",
          font: {
            size: 10
          }
        }
      },
      y: {
        grid: {
          color: "rgba(255, 255, 255, 0.05)"
        },
        ticks: {
          color: "#64748b",
          callback: (value) => `${value}°C`
        }
      }
    }
  };

  return (
    <div className="live-chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Real-Time Temperature Stream</h3>
        <span className="live-badge">
          <span className="pulse-dot"></span> Live
        </span>
      </div>
      <div className="chart-canvas-wrapper">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default LiveChart;
