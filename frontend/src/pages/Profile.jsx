import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";

export default function Profile() {
  const { user, loaded } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (loaded && !user) navigate("/login");
  }, [loaded, user, navigate]);

  if (!loaded) return <p className="profile-loading">Loading...</p>;

  return (
    <div className="profile-container">
      <h2 className="profile-title">My Profile</h2>

      <div className="profile-card">
        <div className="profile-row">
          <span className="profile-label">Name:</span>
          <span className="profile-value">{user.name}</span>
        </div>
        <div className="profile-row">
          <span className="profile-label">Email:</span>
          <span className="profile-value">{user.email}</span>
        </div>
        <div className="profile-row">
          <span className="profile-label">Role:</span>
          <span className="profile-value profile-role">{user.role.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
