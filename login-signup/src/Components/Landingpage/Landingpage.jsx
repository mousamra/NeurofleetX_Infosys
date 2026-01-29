import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Landingpage.css";

const Landingpage = () => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(false);

  useEffect(() => {
    const loggedUser = localStorage.getItem("loggedInUser");
    if (!loggedUser) navigate("/");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <div
      className="landing-page"
      style={{
        backgroundImage:
          "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRIMQ9T0SpGEfyGlQgYAQhcmLTST2A8RawEw&s')",
      }}
    >
      {/* TOP NAV */}
      <header className="top-nav">
        <h2 className="logo">NeuroFleetX</h2>

        <nav className="menu">
          <span onClick={() => navigate("/home")}>Home</span>
          <span onClick={() => navigate("/")}>Login</span>
          <span onClick={() => navigate("/signup")}>Signup</span>

          <div className="profile-container">
            <button
              className="profile-btn"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              Profile ▼
            </button>

            {openDropdown && (
              <div className="profile-dropdown">
                <p onClick={() => navigate("/profile")}>View Profile</p>
                <p onClick={handleLogout}>Logout</p>
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* CENTER CONTENT */}
      <div className="center-box">
        <h1 className="main-title">Choose Your Dashboard</h1>

        <div className="dash-links">
          <div className="dash-item" onClick={() => navigate("/admin")}>
            🛠️ Admin Dashboard
          </div>

          <div className="dash-item" onClick={() => navigate("/fleet")}>
            🚛 Fleet Dashboard
          </div>

          <div className="dash-item" onClick={() => navigate("/driver")}>
            🚚 Driver Dashboard
          </div>

          <div className="dash-item" onClick={() => navigate("/customer")}>
            📦 Customer Dashboard
          </div>

          <div className="dash-item" onClick={() => navigate("/vehicles")}>
            🚗 Vehicle Dashboard
          </div>

          {/* ✅ ROUTE DASHBOARD */}
          <div
            className="dash-item route-card"
            onClick={() => navigate("/route")}
          >
            🧭 Route Optimization Dashboard
          </div>

          {/* ✅ MAINTENANCE DASHBOARD (ADDED) */}
          <div
            className="dash-item maintenance-card"
            onClick={() => navigate("/maintenance")}
          >
            🔧 Maintenance Dashboard
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landingpage;
