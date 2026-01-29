import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">

      <button
  className="back-btn"
  onClick={() => navigate("/home")}
>
  ← Back to Dashboard
</button>


      <h1 className="welcome-text">Welcome Admin</h1>
      <h2 className="dashboard-title">Admin Dashboard</h2>
      <p className="dashboard-sub">Platform analytics and insights</p>

      <div className="dashboard-grid">
        <div className="dash-card border-blue">
          <div className="icon">👤</div>
          <h3>Total Users</h3>
          <p className="value">120</p>
        </div>

        <div className="dash-card border-purple">
          <div className="icon">🚚</div>
          <h3>Total Fleets</h3>
          <p className="value">45</p>
        </div>

        <div className="dash-card border-red">
          <div className="icon">📦</div>
          <h3>Total Bookings</h3>
          <p className="value">680</p>
        </div>

        <div className="dash-card border-green">
          <div className="icon">🟢</div>
          <h3>Active Users</h3>
          <p className="value">87</p>
        </div>

        <div className="dash-card border-orange">
          <div className="icon">✔️</div>
          <h3>Completed Trips</h3>
          <p className="value">540</p>
        </div>

        <div className="dash-card border-gold">
          <div className="icon">💰</div>
          <h3>Total Revenue</h3>
          <p className="value">₹1,40,000</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
