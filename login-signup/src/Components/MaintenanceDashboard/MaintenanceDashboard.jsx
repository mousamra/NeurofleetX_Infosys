import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MaintenanceDashboard.css";

const MaintenanceDashboard = () => {
  const navigate = useNavigate();

  const [engine, setEngine] = useState(82);
  const [battery, setBattery] = useState(76);
  const [tire, setTire] = useState(68);

  const [monitoringOn, setMonitoringOn] = useState(true);
  const [predictionOn, setPredictionOn] = useState(true);
  const [alertsOn, setAlertsOn] = useState(true);

  const alerts = [];
  if (alertsOn) {
    if (engine < 70)
      alerts.push({ id: "VH-102", issue: "Low Engine Health", action: "Schedule Service" });
    if (battery < 70)
      alerts.push({ id: "VH-221", issue: "Battery Degradation", action: "Replace Battery" });
    if (tire < 70)
      alerts.push({ id: "VH-309", issue: "Tire Wear High", action: "Inspect Tires" });
  }

  return (
    <div className="maintenance-container">

      {/* 🔙 BACK BUTTON */}
      <button className="back-btn" onClick={() => navigate("/fleet")}>
        ← Back to Fleet Dashboard
      </button>

      <h1>🔧 Predictive Maintenance & Health Analytics</h1>
      <p className="sub-text">AI-powered vehicle health monitoring</p>

      {/* SERVICES */}
      <div className="service-grid">
        <div className="service-card">
          <span>🛠</span>
          <h4>Health Monitoring</h4>
          <button onClick={() => setMonitoringOn(!monitoringOn)}>
            {monitoringOn ? "Disable" : "Enable"}
          </button>
        </div>

        <div className="service-card">
          <span>📈</span>
          <h4>Maintenance Prediction</h4>
          <button onClick={() => setPredictionOn(!predictionOn)}>
            {predictionOn ? "Disable" : "Enable"}
          </button>
        </div>

        <div className="service-card">
          <span>🚨</span>
          <h4>Alert System</h4>
          <button onClick={() => setAlertsOn(!alertsOn)}>
            {alertsOn ? "Disable" : "Enable"}
          </button>
        </div>
      </div>

      {/* KPI */}
      <div className="kpi-grid">
        <div className="kpi-card green">
          <h4>Avg Engine Health</h4>
          <p>{engine}%</p>
        </div>
        <div className="kpi-card green">
          <h4>Battery Status</h4>
          <p>{battery >= 70 ? "Healthy" : "Warning"}</p>
        </div>
        <div className="kpi-card red">
          <h4>Critical Alerts</h4>
          <p>{alerts.length}</p>
        </div>
        <div className="kpi-card blue">
          <h4>Next Service</h4>
          <p>{engine < 70 || tire < 70 ? "Immediate" : "7 Days"}</p>
        </div>
      </div>

      {/* HEALTH */}
      {monitoringOn && (
        <div className="health-grid">
          {[
            { label: "Engine Health", value: engine, set: setEngine },
            { label: "Battery Health", value: battery, set: setBattery },
            { label: "Tire Health", value: tire, set: setTire },
          ].map((item, i) => (
            <div className="health-card" key={i}>
              <h4>{item.label}</h4>
              <div className="health-value">{item.value}%</div>
              <input
                type="range"
                min="0"
                max="100"
                value={item.value}
                onChange={(e) => item.set(+e.target.value)}
              />
            </div>
          ))}
        </div>
      )}

      {/* ANALYTICS */}
      {predictionOn && (
        <div className="chart-card">
          <h3>📊 Health Analytics Overview</h3>
          <div className="chart">
            {[engine, battery, tire].map((v, i) => (
              <div className="chart-bar" key={i}>
                <div className="bar-fill" style={{ height: `${v * 2}px` }} />
                <span>{["Engine", "Battery", "Tire"][i]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ALERTS */}
      {alertsOn && (
        <div className="alert-card">
          <h3>🚨 Maintenance Alerts</h3>
          {alerts.length === 0 ? (
            <p className="healthy">✅ All systems operating normally</p>
          ) : (
            <div className="alert-list">
              {alerts.map((a, i) => (
                <div className="alert-item" key={i}>
                  <strong>{a.id}</strong> – {a.issue} → {a.action}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MaintenanceDashboard;
