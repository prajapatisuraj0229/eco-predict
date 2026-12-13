import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ul className="sidebar-nav">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            end
          >
            <span className="nav-icon">📊</span>
            <span className="nav-label">Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/map" 
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
          >
            <span className="nav-icon">🗺️</span>
            <span className="nav-label">Map View</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/forecast" 
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
          >
            <span className="nav-icon">🔮</span>
            <span className="nav-label">Forecast</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/advisor" 
            className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
          >
            <span className="nav-icon">💡</span>
            <span className="nav-label">Advisor</span>
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
