import React from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import "./RouteDashboard.css";

export default function RouteDashboard() {
  const navigate = useNavigate();

  return (
    <div className="route-page">

      {/* HERO HEADER */}
      <div className="hero-section">
        <h1>🚦 Route Optimization Dashboard</h1>
        <p>
          AI-powered route planning, traffic awareness, and performance insights
        </p>

        <div className="hero-actions">
          <button className="primary-btn" onClick={() => navigate("/plan")}>
            Plan New Route
          </button>
          <button className="secondary-btn" onClick={() => navigate("/history")}>
            View Reports
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        <div className="stat-card glow">
          <h3>🚚 Active Vehicles</h3>
          <p>12</p>
        </div>

        <div className="stat-card glow">
          <h3>⏱ Avg ETA</h3>
          <p>38 min</p>
        </div>

        <div className="stat-card glow">
          <h3>🚦 Traffic Status</h3>
          <p className="traffic heavytraffic">Heavy</p>
        </div>
      </div>

      {/* MAP PREVIEW */}
      <div className="map-section">
        <h2>🗺 Live Route Preview</h2>

        <div className="map-box">
          <MapContainer center={[20.5937, 78.9629]} zoom={5}>
            <TileLayer
              attribution="© OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </MapContainer>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions">
        <div className="action-card" onClick={() => navigate("/plan")}>
          <h3>🧭 Trip Planning</h3>
          <p>Enter route details & optimization preference</p>
        </div>

        <div className="action-card" onClick={() => navigate("/history")}>
          <h3>📊 History & Reports</h3>
          <p>Analyze AI optimization performance</p>
        </div>
      </div>

    </div>
  );
}
