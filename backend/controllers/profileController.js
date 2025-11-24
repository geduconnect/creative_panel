import db from "../db.js";
import bcrypt from "bcryptjs";

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, password } = req.body;

    if (!name && !password)
      return res.status(400).json({ message: "Nothing to update" });

    let query = "UPDATE users SET ";
    let params = [];
    
    if (name) {
      query += "name = ?";
      params.push(name);
    }
    if (password) {
      const hash = bcrypt.hashSync(password, 10);
      query += params.length ? ", password = ?" : "password = ?";
      params.push(hash);
    }

    query += " WHERE id = ?";
    params.push(userId);

    await db.query(query, params);
    return res.json({ message: "Profile updated successfully" });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
