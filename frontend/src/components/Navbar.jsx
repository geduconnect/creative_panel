import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../api";
import { AuthContext } from "./AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);

  const handleLogout = async () => {
    await api.post("/auth/logout", {}, { withCredentials: true });
    setUser(null);
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        padding: "12px",
        background: "#222",
        color: "#fff",
      }}
    >
      <strong>{user?.role === "admin" ? "Admin Panel" : "CRO Panel"}</strong>

      <div style={{ flex: 1, display: "flex", gap: "20px" }}>
        {user?.role === "admin" && (
          <>
            <NavLink to="/panel" style={{ color: "#fff", textDecoration: "none" }}>
              Panel Generator
            </NavLink>
            <NavLink to="/admin/users" style={{ color: "#fff", textDecoration: "none" }}>
              Users
            </NavLink>
            <NavLink to="/admin/creative" style={{ color: "#fff", textDecoration: "none" }}>
              Creative Requests
            </NavLink>
          </>
        )}

        {user?.role === "cro" && (
          <>
            <NavLink to="/creative" style={{ color: "#fff", textDecoration: "none" }}>
              Create Creative
            </NavLink>
            <NavLink to="/creative/history" style={{ color: "#fff", textDecoration: "none" }}>
              History
            </NavLink>
          </>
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
