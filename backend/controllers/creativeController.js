// backend/controllers/creative.controller.js
import db from "../db.js";

export const addCreative = async (req, res) => {
  try {
    // Accept body fields according to your frontend (image_url, file_name, university etc.)
    const cro_id = req.user.id;
    const { image_url, file_name, university, course, format, headline, description, primary_text } = req.body;

    await db.query(
      `INSERT INTO cro_creatives 
        (cro_id, image_url, file_name, university, course, format, headline, description, primary_text)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [cro_id, image_url || null, file_name || null, university || null, course || null, format || null, headline || null, description || null, primary_text || null]
    );

    res.json({ message: "Creative saved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMyCreatives = async (req, res) => {
  try {
    const cro_id = req.user.id;
    const [rows] = await db.query("SELECT * FROM cro_creatives WHERE cro_id = ? ORDER BY created_at DESC", [cro_id]);
    res.json({ creatives: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
