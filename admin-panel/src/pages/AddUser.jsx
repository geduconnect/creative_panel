import { useState } from "react";
import api from "../api";

function AddUser() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) return alert("All fields required");

    try {
      await api.post("/api/users", form);
      alert("User created");
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      alert(err.response?.data?.error || "Failed");
    }
  };

  return (
    <div className="container">
      <h2>Add User</h2>
      <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button onClick={handleSubmit}>Create User</button>
    </div>
  );
}

export default AddUser;
