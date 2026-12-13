import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./contexts/AppContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import MapView from "./pages/MapView";
import Forecast from "./pages/Forecast";
import Advisor from "./pages/Advisor";

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app-layout">
          <Navbar />
          <div className="app-viewport">
            <Sidebar />
            <main className="page-viewport">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/map" element={<MapView />} />
                <Route path="/forecast" element={<Forecast />} />
                <Route path="/advisor" element={<Advisor />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;