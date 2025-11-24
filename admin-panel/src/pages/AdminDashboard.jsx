import { Link } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const logout = async () => {
    await api.post("/auth/logout");
    window.location.href = "/";
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>
      <Link to="/profile">Go to Profile</Link>
      <br /><br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}
