import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function PanelGenerator() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);
  const [msg, setMsg] = useState("");

  const logout = async () => {
    await api.post("/auth/logout");
    navigate("/admin/login");
  };

  const upload = async () => {
    if (!file) return alert("Choose file");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await api.post("/generate?template=template1.png", fd, { headers: { "Content-Type": "multipart/form-data" }});
      setImages(res.data.images || []);
      setMsg(res.data.message || "Done");
    } catch (err) {
      setMsg(err.response?.data?.error || "Failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Panel Generator (Admin)</h2>
      <button onClick={logout}>Logout</button>
      <hr />
      <input type="file" accept=".xlsx,.csv" onChange={e=>setFile(e.target.files?.[0]||null)} />
      <button onClick={upload}>Upload & Generate</button>
      <p>{msg}</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {images.map((src,i) => (
          <div key={i} style={{ border: "1px solid #ccc", padding: 5 }}>
            <img src={src} style={{ width: 200 }} alt="" />
            <a href={src} target="_blank" rel="noreferrer">Open</a>
          </div>
        ))}
      </div>
    </div>
  );
}
