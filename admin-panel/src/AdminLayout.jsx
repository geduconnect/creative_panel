import { Link } from "react-router-dom";
import api from "./api";

export default function AdminLayout({ children }) {
  const logout = async () => {
    await api.post("/auth/logout");
    window.location.href = "/dashboard";
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <div style={{
        width: 220,
        height: "100vh",
        background: "#1a1a1a",
        color: "#fff",
        padding: 20
      }}>
        <h2 style={{ marginBottom: 30 }}>Admin Panel</h2>

        <Link to="/dashboard" style={{ color: "white", display: "block", marginBottom: 15 }}>Dashboard</Link>
        <Link to="/profile" style={{ color: "white", display: "block", marginBottom: 15 }}>Profile</Link>
        <Link to="/users" style={{ color: "white", display: "block", marginBottom: 15 }}>Users</Link>
        <Link to="/exams" style={{ color: "white", display: "block", marginBottom: 15 }}>Exams</Link>
        <Link to="/reports" style={{ color: "white", display: "block", marginBottom: 15 }}>Reports</Link>
        <Link to="/settings" style={{ color: "white", display: "block", marginBottom: 15 }}>Settings</Link>

        <button style={{ marginTop: 20 }} onClick={logout}>Logout</button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: 25, minHeight: "100vh", background: "#f3f5f7" }}>
        {children}
      </div>
    </div>
  );
}
