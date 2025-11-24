import React, { useState, useContext } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";

export default function PanelGenerator() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);

  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);
  const [msg, setMsg] = useState("");

  const handleLogout = async () => {
    await api.post("/api/auth/logout", {}, { withCredentials: true });
    setUser(null);
    navigate("/login");
  };

  const handleUpload = async () => {
    if (!file) return setMsg("⚠️ Please upload CSV / Excel file first");

    const fd = new FormData();
    fd.append("file", file);

    try {
      setMsg("⏳ Processing... Please wait");
      const res = await api.post("/api/generate", fd, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      setImages(res.data.images || []);
      setMsg("✔️ Creative generation completed");
    } catch (err) {
      setMsg(err.response?.data?.error || "❌ Generation failed");
    }
  };

  return (
    <div className="pg-container">
      <div className="pg-header">
        <h2>🔹 Panel Generator — {user?.name || "CRO"}</h2>
        <button className="pg-logout" onClick={handleLogout}>Logout</button>
      </div>

      <div className="pg-box">
        <input
          type="file"
          accept=".xlsx,.csv"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        <button className="pg-btn" onClick={handleUpload}>
          Upload & Generate Creatives
        </button>

        {msg && <p className="pg-msg">{msg}</p>}
      </div>

      <div className="pg-gallery">
        {images.length > 0 &&
          images.map((src, i) => (
            <div key={i} className="pg-img-card">
              <img src={src} alt="" />
              <a href={src} target="_blank" rel="noreferrer">Open Image</a>
            </div>
          ))}
      </div>
    </div>
  );
}
