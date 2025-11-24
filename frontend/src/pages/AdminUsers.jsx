import React, { useEffect, useState } from "react";
import api from "../api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "cro" });
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/api/admin/users");
      setUsers(res.data.users || []);
    } catch {
      alert("Failed to load users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.email) return alert("Name & Email required");
    setLoading(true);

    try {
      if (editingUser) {
        await api.put(`/api/admin/users/${editingUser.id}`, form);
        alert("User updated");
      } else {
        await api.post("/api/admin/users", form);
        alert("User added");
      }
      setForm({ name: "", email: "", password: "", role: "cro" });
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.error || "Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete user?")) return;
    try {
      await api.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch {
      alert("Failed to delete");
    }
  };

  const startEdit = (user) => {
    setEditingUser(user);
    setForm({ name: user.name, email: user.email, password: "", role: user.role });
  };


  const cancelEdit = () => {
    setEditingUser(null);
    setForm({ name: "", email: "", password: "", role: "cro" });
  };

  return (
    <div className="admin-users-container">
      <h2>Admin – Manage Users</h2>
      <hr />

    <button className="admin-btn" onClick={() => {
  setEditingUser({});
  setForm({ name: "", email: "", password: "", role: "cro" });
}}>
  ➕ Add User
</button>

      {/* ---------- Modal ---------- */}
      {editingUser !== null && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>{editingUser.id ? "Edit User" : "Add New User"}</h3>

            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              type="password"
              placeholder={editingUser.id ? "New Password (optional)" : "Password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="cro">CRO</option>
              <option value="admin">Admin</option>
            </select>

            <div className="modal-actions">
              <button className="admin-btn" onClick={handleSubmit}>
                {editingUser.id ? "Update User" : "Add User"}
              </button>

              <button
                className="admin-btn cancel"
                onClick={() => cancelEdit()}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <table className="admin-users-table">
        <thead>
          <tr style={{ background: "#eee" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{new Date(u.created_at).toLocaleString()}</td>
              <td>
                <button className="admin-table-btn edit" onClick={() => startEdit(u)}>Edit</button>
                <button className="admin-table-btn delete" onClick={() => handleDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {!users.length && (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
