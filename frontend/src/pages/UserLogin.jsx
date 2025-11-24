import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function UserLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await api.post("/auth/user/login", { email, password });
      alert(res.data?.message || "Login success");
      navigate("/user/dashboard");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Login</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <br/>
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <br/>
      <button onClick={login}>Login</button>
    </div>
  );
}
