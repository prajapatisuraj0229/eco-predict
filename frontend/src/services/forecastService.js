import api from "./api";

export const getForecastHistory = async () => {
  const res = await api.get("/api/forecast/history");
  return res.data;
};

export const generateForecast = async (data) => {
  const res = await api.post("/api/forecast/generate", data);
  return res.data;
};
