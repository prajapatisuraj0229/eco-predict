import React, { useContext } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { AppContext } from "../contexts/AppContext";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Resolve Leaflet marker icon asset path issues in React / Vite
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow
});

const MapComponent = () => {
  const { locations, liveData } = useContext(AppContext);
  const center = [26.1, 87.9];
  const zoom = 7;

  // Find the latest telemetry for a specific sensor code
  const getLatestTelemetry = (sensorCode) => {
    const record = liveData.find(
      (r) => r.sensorId && r.sensorId.sensorCode === sensorCode
    );
    if (record) {
      return {
        temperature: record.temperature,
        airQuality: record.airQuality
      };
    }
    return null;
  };

  return (
    <div className="map-wrapper">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={true}
        className="leaflet-map-container"
      >
        {/* Dark mode tiles from CartoDB */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {locations && locations.features && locations.features.map((feature, idx) => {
          const coords = feature.geometry.coordinates; // [lng, lat]
          const position = [coords[1], coords[0]]; // [lat, lng]
          const sensorCode = feature.properties.sensorCode;
          const telemetry = getLatestTelemetry(sensorCode);

          return (
            <Marker key={feature.properties.sensorId || idx} position={position}>
              <Popup>
                <div className="map-popup-content">
                  <h4 className="popup-sensor-code">{sensorCode}</h4>
                  <div className="popup-details">
                    <div className="popup-detail-row">
                      <span className="popup-label">Temp:</span>
                      <span className="popup-value">
                        {telemetry ? `${telemetry.temperature}°C` : "N/A"}
                      </span>
                    </div>
                    <div className="popup-detail-row">
                      <span className="popup-label">AQI:</span>
                      <span className="popup-value">
                        {telemetry ? telemetry.airQuality : "N/A"}
                      </span>
                    </div>
                    <div className="popup-detail-row">
                      <span className="popup-label">Status:</span>
                      <span className={`popup-value status-badge-${feature.properties.status}`}>
                        {feature.properties.status || "active"}
                      </span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
