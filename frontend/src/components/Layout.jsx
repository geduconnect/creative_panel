import { Link, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";

export default function Layout() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    api.get("/api/auth/me", { withCredentials: true })
      .then(res => setRole(res.data.role))
      .catch(() => { });
  }, []);

  const handleLogout = async () => {
    await api.post("/api/auth/logout", {}, { withCredentials: true });
    window.location.href = "/login";
  };

  return (
    <div className="layout-container">
      <aside className="sidebar">
        <h2 className="logo">G Educonnect</h2>

        <nav>
          {/* Correct Profile route */}
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>

          {role === "admin" && (
            <>
              <Link to="/admin/users">Users</Link>
              <Link to="/admin/creatives">Creatives</Link>
            </>
          )}

          {role === "cro" && (
            <>
              <Link to="/cro/panel">Panel Generator</Link>
              <Link to="/cro/creatives">Creative History</Link>
            </>
          )}
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
