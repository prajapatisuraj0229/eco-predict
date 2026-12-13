import api from "./api";

export const getLiveSensorData = async () => {
  const res = await api.get("/api/sensor/live");
  return res.data;
};

export const getGeoJSONLocations = async () => {
  const res = await api.get("/api/sensor/location");
  return res.data;
};