// backend/controllers/user.controller.js
import db from "../db.js";
import bcrypt from "bcryptjs";

export const getUsers = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, name, email, role, created_at FROM users ORDER BY id DESC");
    res.json({ users: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) return res.status(400).json({ message: "Missing fields" });

    const hashed = await bcrypt.hash(password, 10);
    await db.query("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", [name, email, hashed, role]);
    res.json({ message: "User created" });
  } catch (err) {
    console.error(err);
    if (err.code === "ER_DUP_ENTRY") return res.status(400).json({ message: "Email already exists" });
    res.status(500).json({ message: "Server error" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const { id } = req.params;
    if (!name || !email || !role) return res.status(400).json({ message: "Missing fields" });

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      await db.query("UPDATE users SET name=?, email=?, password=?, role=? WHERE id=?", [name, email, hashed, role, id]);
    } else {
      await db.query("UPDATE users SET name=?, email=?, role=? WHERE id=?", [name, email, role, id]);
    }
    res.json({ message: "User updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM users WHERE id = ?", [id]);
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
