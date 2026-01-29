import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./FleetDashboard.css";

const revenueData = [
  { month: "Jan", revenue: 15000 },
  { month: "Feb", revenue: 20000 },
  { month: "Mar", revenue: 27000 },
  { month: "Apr", revenue: 35000 },
];

const distanceData = [
  { month: "Jan", km: 12000 },
  { month: "Feb", km: 25000 },
  { month: "Mar", km: 42000 },
  { month: "Apr", km: 78000 },
];

const FleetDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="fleet-layout">
      {/* ===== SIDEBAR ===== */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>🚛 Fleet Manager</h3>
          <span>DASHBOARD</span>
        </div>

        <ul className="sidebar-menu">
          <li className="active">📊 Overview</li>
          <li onClick={() => navigate("/maintenance")}>🔧 Maintenance</li>
          <li onClick={() => navigate("/route")}>🧭 Route Optimization</li>
          <li onClick={() => navigate("/profile")}>👤 Profile</li>
        </ul>
      </aside>

      {/* ===== CONTENT ===== */}
      <main className="fleet-content">
        <h2 className="overview-title">📊 Overview</h2>

        <div className="chart-grid">
          {/* ===== MONTHLY REVENUE BAR CHART ===== */}
          <div className="chart-card">
            <h4>Monthly Revenue</h4>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* ===== DISTANCE LINE CHART ===== */}
          <div className="chart-card">
            <h4>Distance Covered</h4>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={distanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="km"
                  stroke="#38bdf8"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FleetDashboard;
