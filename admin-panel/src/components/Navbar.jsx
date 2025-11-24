import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../api";

export default function Navbar() {
  const navigate = useNavigate();
  const [role, setRole] = useState(null);

  useEffect(() => {
    // auto-get user role using HTTP-only cookie
    api.get("/auth/me", { withCredentials: true })
      .then(res => setRole(res.data.role))
      .catch(() => navigate("/admin/login")); // cookie expired → redirect
  }, []);

  const handleLogout = async () => {
    await api.post("/auth/logout", {}, { withCredentials: true });
    navigate("/admin/login");
  };

  return (
    <nav style={{ display: "flex", gap: "20px", padding: "12px", background: "#222", color: "#fff" }}>
      <strong>{role === "admin" ? "Admin Panel" : "User Panel"}</strong>

      <div style={{ flex: 1, display: "flex", gap: "20px" }}>
        {role === "admin" && (
          <>
            <NavLink to="/panel" style={{ color: "#fff", textDecoration: "none" }}>Panel Generator</NavLink>
            <NavLink to="/admin/users" style={{ color: "#fff", textDecoration: "none" }}>Users</NavLink>
          </>
        )}

        {role === "user" && (
          <NavLink to="/user/dashboard" style={{ color: "#fff", textDecoration: "none" }}>
            Dashboard
          </NavLink>
        )}
      </div>

      <button
        onClick={handleLogout}
        style={{
          padding: "6px 12px",
          background: "red",
          border: "none",
          borderRadius: "4px",
          color: "white",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </nav>
  );
}
