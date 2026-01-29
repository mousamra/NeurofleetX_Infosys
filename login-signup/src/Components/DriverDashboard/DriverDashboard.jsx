import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DriverDashboard.css";

const DriverDashboard = () => {
  const navigate = useNavigate();
  const [activeTrip, setActiveTrip] = useState(null);

  /* LOAD ASSIGNED ROUTE */
  useEffect(() => {
    const trips = JSON.parse(localStorage.getItem("tripHistory"));
    if (trips && trips.length > 0) {
      setActiveTrip(trips[0]); // latest planned trip
    }
  }, []);

  return (
    <div className="dashboard-container">

      {/* BACK BUTTON */}
      <button
        className="back-btn"
        onClick={() => navigate("/home")}
      >
        ← Back to Dashboard
      </button>

      {/* HEADER */}
      <h1 className="welcome-text">Welcome Driver</h1>
      <h2 className="dashboard-title">Driver Dashboard</h2>
      <p className="dashboard-sub">Daily insights & statistics</p>

      {/* STATS CARDS */}
      <div className="dashboard-grid">
        <div className="dash-card border-blue">
          <div className="icon">📅</div>
          <h3>Today's Trips</h3>
          <p className="value">4</p>
        </div>

        <div className="dash-card border-green">
          <div className="icon">💵</div>
          <h3>Today's Earnings</h3>
          <p className="value">₹850</p>
        </div>

        <div className="dash-card border-purple">
          <div className="icon">📍</div>
          <h3>Distance Covered</h3>
          <p className="value">52 km</p>
        </div>

        <div className="dash-card border-red">
          <div className="icon">⭐</div>
          <h3>Driver Rating</h3>
          <p className="value">4.8</p>
        </div>

        <div className="dash-card border-orange">
          <div className="icon">✔️</div>
          <h3>Completed Trips</h3>
          <p className="value">201</p>
        </div>

        <div className="dash-card border-gold">
          <div className="icon">📊</div>
          <h3>Acceptance Rate</h3>
          <p className="value">93%</p>
        </div>
      </div>

      {/* 🔹 ASSIGNED ROUTE */}
      <div className="active-trip-box">
        <h3>🗺️ Assigned Route</h3>

        {activeTrip ? (
          <div className="trip-details">
            <p><b>From:</b> {activeTrip.source}</p>
            <p><b>To:</b> {activeTrip.destination}</p>
            <p><b>Vehicle:</b> {activeTrip.vehicle}</p>
            <p><b>Optimization:</b> {activeTrip.preference}</p>
            <p>
              <b>Status:</b>{" "}
              <span className="status running">Route Assigned</span>
            </p>
            <small>Assigned on: {activeTrip.date}</small>
          </div>
        ) : (
          <p className="no-trip">No route assigned yet</p>
        )}
      </div>

    </div>
  );
};

export default DriverDashboard;
