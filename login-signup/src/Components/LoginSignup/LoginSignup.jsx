import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginSignup.css";

const LoginSignup = () => {
  const [mode, setMode] = useState("register"); // register | login
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const name = form.get("name");
    const email = form.get("email");
    const password = form.get("password");

    /* ===== REGISTER ===== */
    if (mode === "register") {
      if (!role) {
        alert("Please select a role");
        return;
      }

      const user = { name, email, password, role };
      localStorage.setItem("registeredUser", JSON.stringify(user));

      alert("Registration successful! Please login.");
      setMode("login");
      e.target.reset();
      return;
    }

    /* ===== LOGIN ===== */
    if (mode === "login") {
      const user = JSON.parse(localStorage.getItem("registeredUser"));

      if (!user || user.email !== email || user.password !== password) {
        alert("Invalid login credentials");
        return;
      }

      localStorage.setItem("loggedInUser", JSON.stringify(user));
      redirectByRole(user.role);
    }
  };

  /* ===== ROLE BASED REDIRECT ===== */
  const redirectByRole = (role) => {
    switch (role) {
      case "Admin":
        navigate("/admin");
        break;
      case "FleetManager":
        navigate("/fleet");
        break;
      case "Customer":
        navigate("/customer");
        break;
      case "Driver":
        navigate("/driver");
        break;
      default:
        navigate("/home");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{mode === "register" ? "Register" : "Login"}</h2>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <input type="text" name="name" placeholder="Name" required />
          )}

          <input type="email" name="email" placeholder="Email" required />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
          />

          {mode === "register" && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="FleetManager">Fleet Manager</option>
              <option value="Customer">Customer</option>
              <option value="Driver">Driver</option>
            </select>
          )}

          <button type="submit">
            {mode === "register" ? "Register" : "Login"}
          </button>
        </form>

        <p
          className="toggle-text"
          onClick={() =>
            setMode(mode === "register" ? "login" : "register")
          }
        >
          {mode === "register"
            ? "Already have an account? Login"
            : "Create an account"}
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;
