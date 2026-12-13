import React from "react";
import socket from "../services/socket";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [connected, setConnected] = useState(socket.connected);

  useEffect(() => {
    const handleConnect = () => setConnected(true);
    const handleDisconnect = () => setConnected(false);

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="logo-icon">🌍</span>
        <span className="logo-text">ecoPredict</span>
      </div>
      <div className="navbar-status">
        <span className={`status-dot ${connected ? "online" : "offline"}`}></span>
        <span className="status-text">{connected ? "Connected" : "Reconnecting..."}</span>
      </div>
    </nav>
  );
};

export default Navbar;
