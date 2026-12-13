import React, { createContext, useState, useEffect } from "react";
import { getLiveSensorData, getGeoJSONLocations } from "../services/sensorService";
import socket from "../services/socket";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [liveData, setLiveData] = useState([]);
  const [locations, setLocations] = useState({ type: "FeatureCollection", features: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [live, locs] = await Promise.all([
        getLiveSensorData(),
        getGeoJSONLocations()
      ]);
      setLiveData(live);
      setLocations(locs);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
      setError("Failed to load environmental data. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();

    // Listen to real-time updates from socket
    socket.on("connect", () => {
      console.log("Connected to Realtime Socket Server");
    });

    socket.on("sensor:update", (data) => {
      console.log("Received realtime sensor update:", data);
      
      // Adapt the socket payload to match the DB document structure
      const adaptedReading = {
        _id: data._id || Math.random().toString(36).substring(2, 11),
        sensorId: {
          sensorCode: data.sensorCode || "ESP32_001",
          type: "ESP32",
          status: "active"
        },
        temperature: Number(data.temperature),
        humidity: Number(data.humidity),
        airQuality: Number(data.airQuality),
        timestamp: data.timestamp || new Date().toISOString()
      };

      setLiveData((prevData) => {
        // Add new reading to the front, and slice to keep only the last 20
        const updated = [adaptedReading, ...prevData];
        return updated.slice(0, 20);
      });
    });

    return () => {
      socket.off("connect");
      socket.off("sensor:update");
    };
  }, []);

  return (
    <AppContext.Provider
      value={{
        liveData,
        locations,
        loading,
        error,
        refreshData: fetchInitialData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
