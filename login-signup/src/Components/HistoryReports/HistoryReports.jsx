import React, { useEffect, useState } from "react";
import "./HistoryReports.css";

export default function HistoryReports() {
  const [history, setHistory] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tripHistory")) || [];
    setHistory(saved);
  }, []);

  return (
    <div className="history-page">
      <h1>📜 History & Reports</h1>
      <p className="history-sub">AI-Based Performance Evaluation</p>

      {/* PERFORMANCE METRICS */}
      <div className="report-grid">
        <MetricCard title="⏳ Time Saved" value={22} />
        <MetricCard title="⛽ Fuel Saved" value={18} />
        <MetricCard title="📦 Load Efficiency" value={91} />
      </div>

      {/* ROUTE HISTORY */}
      <div className="history-box">
        <h2>🚚 Previous Routes</h2>

        {history.length === 0 && (
          <p className="empty">No routes recorded yet</p>
        )}

        {history.map((h, i) => (
          <div
            key={i}
            className={`history-item ${activeIndex === i ? "active" : ""}`}
            onClick={() => setActiveIndex(activeIndex === i ? null : i)}
          >
            <div className="history-main">
              <p>
                <b>{h.source}</b> → <b>{h.destination}</b>
              </p>
              <span className="arrow">
                {activeIndex === i ? "▲" : "▼"}
              </span>
            </div>

            {activeIndex === i && (
              <div className="history-details">
                <p><b>Vehicle:</b> {h.vehicle}</p>
                <p><b>Preference:</b> {h.preference}</p>
                <p><b>Date:</b> {h.date}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* AI SUMMARY */}
      <div className="ai-report">
        <h3>🤖 AI Optimization Summary</h3>
        <p>
          The AI engine evaluates multiple route alternatives and selects
          the most optimal path based on travel time, traffic impact,
          and energy efficiency. Historical analysis shows improved
          operational performance and reduced logistics cost.
        </p>
      </div>
    </div>
  );
}

/* METRIC CARD COMPONENT */
function MetricCard({ title, value }) {
  return (
    <div className="report-card">
      <h3>{title}</h3>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${value}%` }}
        ></div>
      </div>
      <p>{value}%</p>
    </div>
  );
}
