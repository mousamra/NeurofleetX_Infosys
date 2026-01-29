import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CustomerDashboard.css";

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [activeTrip, setActiveTrip] = useState(null);

  /* LOAD TRIP FROM TRIP PLANNING */
  useEffect(() => {
    const trips = JSON.parse(localStorage.getItem("tripHistory"));
    if (trips && trips.length > 0) {
      setActiveTrip(trips[0]); // latest trip
    }
  }, []);

  return (
    <div className="dashboard-container">

      {/* TOP BAR */}
      <div className="top-bar">
        <h2 className="brand">NeuroFleetX</h2>
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>

      {/* HEADER */}
      <h1 className="welcome-text">Welcome</h1>
      <h2 className="dashboard-title">Customer Dashboard</h2>
      <p className="dashboard-sub">Track your shipments and orders</p>

      {/* STATS CARDS */}
      <div className="dashboard-grid">
        <div className="dash-card blue">
          <span className="icon">📦</span>
          <h3>Active Bookings</h3>
          <p className="value">1</p>
        </div>

        <div className="dash-card purple">
          <span className="icon">🧭</span>
          <h3>Total Trips</h3>
          <p className="value">24</p>
        </div>

        <div className="dash-card red">
          <span className="icon">₹</span>
          <h3>Total Spent</h3>
          <p className="value">₹450</p>
        </div>

        <div className="dash-card green">
          <span className="icon">💰</span>
          <h3>Amount Saved</h3>
          <p className="value">₹35</p>
        </div>

        <div className="dash-card yellow">
          <span className="icon">🚚</span>
          <h3>Upcoming Trips</h3>
          <p className="value">2</p>
        </div>

        <div className="dash-card cyan">
          <span className="icon">❤️</span>
          <h3>Favorite Routes</h3>
          <p className="value">3</p>
        </div>
      </div>

      {/* 🔹 ACTIVE TRIP SECTION */}
      <div className="active-trip-box">
        <h3>🗺️ Active Trip Details</h3>

        {activeTrip ? (
          <div className="trip-details">
            <p><b>From:</b> {activeTrip.source}</p>
            <p><b>To:</b> {activeTrip.destination}</p>
            <p><b>Vehicle:</b> {activeTrip.vehicle}</p>
            <p><b>Optimization:</b> {activeTrip.preference}</p>
            <p><b>Status:</b> <span className="status">In Progress</span></p>
            <small>Planned on: {activeTrip.date}</small>
          </div>
        ) : (
          <p className="no-trip">No active trips available</p>
        )}
      </div>

    </div>
  );
};

export default CustomerDashboard;
