import React, { useContext } from "react";
import MapComponent from "../maps/MapComponent";
import { AppContext } from "../contexts/AppContext";

const MapView = () => {
  const { locations } = useContext(AppContext);
  const activeSensorsCount = locations?.features?.length || 0;

  return (
    <div className="map-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Geographical Sensors Map</h1>
          <p className="page-subtitle">Interactive Leaflet visualization of edge node sensor placements</p>
        </div>
        <div className="map-stats shadow-card">
          <span className="stats-number">{activeSensorsCount}</span>
          <span className="stats-label">Active Nodes</span>
        </div>
      </div>

      <div className="map-container shadow-card">
        <MapComponent />
      </div>
    </div>
  );
};

export default MapView;
