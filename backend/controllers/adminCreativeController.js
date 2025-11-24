// backend/controllers/adminCreative.controller.js
import db from "../db.js";

export const getAllCreatives = async (req, res) => {
  try {
    const { status, cro_id, search } = req.query;
    let where = [];
    let params = [];

    if (status) { where.push("cc.status = ?"); params.push(status); }
    if (cro_id) { where.push("cc.cro_id = ?"); params.push(cro_id); }
    if (search) { where.push("(cc.university LIKE ? OR cc.course LIKE ? OR u.name LIKE ?)"); params.push(`%${search}%`, `%${search}%`, `%${search}%`); }

    const whereSQL = where.length ? "WHERE " + where.join(" AND ") : "";
    const sql = `
      SELECT cc.*, u.name AS cro_name, u.email AS cro_email
      FROM cro_creatives cc
      JOIN users u ON cc.cro_id = u.id
      ${whereSQL}
      ORDER BY cc.created_at DESC
    `;
    const [rows] = await db.query(sql, params);
    res.json({ creatives: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateCreativeStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, admin_comment } = req.body;
    if (!["approved", "rejected", "pending"].includes(status)) return res.status(400).json({ message: "Invalid status" });

    await db.query("UPDATE cro_creatives SET status = ?, admin_comment = ? WHERE id = ?", [status, admin_comment || null, id]);
    res.json({ message: "Creative status updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
