import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data.user);
      } catch (err) {
        navigate("/user/login");
      }
    })();
  }, [navigate]);

  const logout = async () => {
    await api.post("/auth/logout");
    navigate("/user/login");
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome, {user.name}</h2>
      <button onClick={logout}>Logout</button>
      <div style={{ marginTop: 20 }}>
        {user.panel_url ? (
          <>
            <img src={user.panel_url} alt="panel" style={{ maxWidth: "100%" }} />
            <a href={user.panel_url} download>Download</a>
          </>
        ) : <p>No panel available</p>}
      </div>
    </div>
  );
}
