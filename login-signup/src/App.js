import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* AUTH */
import LoginSignup from "./Components/LoginSignup/LoginSignup";

/* LANDING */
import Landingpage from "./Components/Landingpage/Landingpage";

/* DASHBOARDS */
import AdminDashboard from "./Components/AdminDashboard/AdminDashboard";
import FleetDashboard from "./Components/FleetDashboard/FleetDashboard";
import DriverDashboard from "./Components/DriverDashboard/DriverDashboard";
import CustomerDashboard from "./Components/CustomerDashboard/CustomerDashboard";
import VehicleDashboard from "./Components/VehicleDashboard/VehicleDashboard";

/* PROFILE */
import Profile from "./Components/Profile/Profile";

/* MODULE 3 – ROUTE OPTIMIZATION */
import RouteDashboard from "./Components/RouteDashboard/RouteDashboard";
import TripPlanning from "./Components/TripPlanning/TripPlanning";
import HistoryReports from "./Components/HistoryReports/HistoryReports";

/* MODULE 4 – PREDICTIVE MAINTENANCE */
import MaintenanceDashboard from "./Components/MaintenanceDashboard/MaintenanceDashboard";

/* TEST PAGE */
function Test() {
  return <h1 style={{ color: "white", textAlign: "center" }}>Test page works</h1>;
}

/* 404 PAGE */
function NotFound() {
  return (
    <h2 style={{ color: "white", textAlign: "center" }}>
      404 – Page Not Found
    </h2>
  );
}

function App() {
  return (
    <Router>
      <Routes>

        {/* ================= AUTH ================= */}
        <Route path="/" element={<LoginSignup />} />

        {/* ================= LANDING ================= */}
        <Route path="/home" element={<Landingpage />} />

        {/* ================= DASHBOARDS ================= */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/fleet" element={<FleetDashboard />} />
        <Route path="/driver" element={<DriverDashboard />} />
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/vehicles" element={<VehicleDashboard />} />

        {/* ================= PROFILE ================= */}
        <Route path="/profile" element={<Profile />} />

        {/* ================= MODULE 3 ================= */}
        <Route path="/route" element={<RouteDashboard />} />
        <Route path="/module3" element={<RouteDashboard />} />
        <Route path="/plan" element={<TripPlanning />} />
        <Route path="/history" element={<HistoryReports />} />
        <Route path="/reports" element={<HistoryReports />} />

        {/* ================= MODULE 4 ================= */}
        <Route
          path="/maintenance"
          element={<MaintenanceDashboard />}
        />

        {/* ================= TEST ================= */}
        <Route path="/test" element={<Test />} />

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </Router>
  );
}

export default App;
