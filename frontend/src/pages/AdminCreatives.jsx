import { useState, useEffect, useContext } from "react";
import api from "../api";
import { AuthContext } from "../components/AuthContext";

export default function AdminCreatives() {
  const { user } = useContext(AuthContext);
  const [creatives, setCreatives] = useState([]);
  const [msg, setMsg] = useState("");

  const fetchCreatives = async () => {
    try {
      const res = await api.get("/api/creatives");
      setCreatives(res.data || []);
    } catch (err) {
      setMsg(err.response?.data?.error || "Failed to load creatives");
    }
  };

  useEffect(() => {
    fetchCreatives();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin — All Creatives Generated</h2>
      <p>Logged in: {user?.name} ({user?.role})</p>

      <p style={{ color: "red" }}>{msg}</p>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            <th style={th}>User Name</th>
            <th style={th}>Email</th>
            <th style={th}>File Name</th>
            <th style={th}>Preview</th>
            <th style={th}>Generated On</th>
            <th style={th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {creatives.length === 0 && (
            <tr>
              <td colSpan={6} style={{ textAlign: "center", padding: 20 }}>
                No creatives generated yet
              </td>
            </tr>
          )}
          {creatives.map((item) => (
            <tr key={item.id}>
              <td style={td}>{item.user_name}</td>
              <td style={td}>{item.email}</td>
              <td style={td}>{item.file_name}</td>
              <td style={td}>
                <img
                  src={item.creative_url}
                  alt=""
                  style={{ width: 100, borderRadius: 4, boxShadow: "0 0 3px #aaa" }}
                />
              </td>
              <td style={td}>{new Date(item.created_at).toLocaleString()}</td>
              <td style={td}>
                <a href={item.creative_url} target="_blank" rel="noreferrer">
                  Open
                </a>
                &nbsp;|&nbsp;
                <a href={item.creative_url} download>
                  Download
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  padding: "10px",
  border: "1px solid #ddd",
  fontWeight: "bold"
};

const td = {
  padding: "10px",
  border: "1px solid #ddd"
};
