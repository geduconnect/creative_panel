import React, { useEffect, useState } from "react";
import api from "../api";


export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchUsers = async () => {
    const res = await api.get("/admin/users", { withCredentials: true });
    setUsers(res.data);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/admin/users/${editingId}`, form, { withCredentials: true });
    } else {
      await api.post("/admin/users", form, { withCredentials: true });
    }

    setForm({ name: "", email: "", password: "" });
    setEditingId(null);
    fetchUsers();
  };

  const handleEdit = (u) => {
    setEditingId(u.id);
    setForm({ name: u.name, email: u.email, password: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await api.delete(`/admin/users/${id}`, { withCredentials: true });
    fetchUsers();
  };

  return (
    <div>
      <h2 className="mb-3">User Management</h2>

      {/* Add / Edit Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text" placeholder="Name" className="form-control mb-2"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email" placeholder="Email" className="form-control mb-2"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        {!editingId && (
          <input
            type="password" placeholder="Password" className="form-control mb-2"
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        )}
        <button className="btn btn-primary w-100">
          {editingId ? "Update User" : "Add User"}
        </button>
      </form>

      <hr />

      {/* User Table */}
      <table className="table table-bordered">
        <thead>
          <tr><th>#</th><th>Name</th><th>Email</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={u.id}>
              <td>{i + 1}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(u)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
