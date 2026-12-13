import { useContext } from "react";
import { AppContext } from "../contexts/AppContext";

const useRealtime = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useRealtime must be used within an AppProvider");
  }
  return context;
};

export default useRealtime;
