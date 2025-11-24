import express from "express";
import archiver from "archiver";
import fs from "fs";
import path from "path";

import db from "../db.js";
import { auth } from "../middleware/authmiddleware.js";
import { allowRole } from "../middleware/requireRole.js";

const router = express.Router();
// 📌 Creative History (with filters + pagination)
// GET /api/cro/creatives-history?page=&university=&course=
router.get(
  "/creatives-history",
  auth,
  allowRole(["cro", "admin"]),
  async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const { name, igc_code } = req.query;

      let where = "WHERE 1=1";
      let params = [];

      if (name) {
        where += " AND name LIKE ?";
        params.push(`%${name}%`);
      }

      if (igc_code) {
        where += " AND igc_code LIKE ?";
        params.push(`%${igc_code}%`);
      }

      // get paginated results
      const [rows] = await db.query(
        `SELECT * FROM cro_creatives ${where} ORDER BY id DESC LIMIT ? OFFSET ?`,
        [...params, limit, offset]
      );

      // get total count (without pagination)
      const [[{ total }]] = await db.query(
        `SELECT COUNT(*) as total FROM cro_creatives ${where}`,
        params
      );

      return res.json({
        creatives: rows,
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Server Error" });
    }
  }
);
// 📌 Download ZIP based on filters
router.get("/download-filtered", auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { filterType, name, igc_code, fromDate, toDate } = req.query;

    let where = `WHERE user_id = ? AND deleted = 0`;
    const params = [userId];

    if (filterType === "name" && name) {
      where += ` AND name LIKE ?`;
      params.push(`%${name}%`);
    }

    if (filterType === "igc" && igc_code) {
      where += ` AND igc_code LIKE ?`;
      params.push(`%${igc_code}%`);
    }

    if (filterType === "date" && fromDate && toDate) {
      where += ` AND DATE(created_at) BETWEEN ? AND ?`;
      params.push(fromDate, toDate);
    }

    const [rows] = await db.query(
      `SELECT creative_url FROM cro_creatives ${where} ORDER BY created_at DESC`,
      params
    );

    if (!rows.length)
      return res.status(404).json({ message: "No creatives for ZIP" });

    const zipName = `filtered_creatives_${userId}_${Date.now()}.zip`;
    res.attachment(zipName);

    const archive = archiver("zip", { zlib: { level: 9 } });
    archive.pipe(res);

    rows.forEach((item, index) => {
      const filePath = path.join("generated", path.basename(item.creative_url));
      if (fs.existsSync(filePath)) {
        archive.file(filePath, { name: `creative_${index + 1}.png` });
      }
    });

    archive.finalize();
  } catch (err) {
    console.error("Download Filter ZIP Error:", err);
    res.status(500).json({ error: "Server error while downloading filtered ZIP" });
  }
});


// 📌 Soft delete creative
router.delete("/creative/:id", auth, async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;

  await db.query(
    "UPDATE cro_creatives SET deleted = 1 WHERE id = ? AND user_id = ?",
    [id, userId]
  );

  res.json({ success: true, message: "Creative deleted" });
});

// 📌 Download all creatives in ZIP
router.get("/download-all", auth, async (req, res) => {
  try {
    const userId = req.user.id;

    const [creatives] = await db.query(
      "SELECT creative_url FROM cro_creatives WHERE user_id = ? AND deleted = 0 ORDER BY created_at DESC",
      [userId]
    );

    if (!creatives.length) {
      return res.status(404).json({ message: "No creatives found" });
    }

    const zipName = `creatives_${userId}_${Date.now()}.zip`;
    res.attachment(zipName);

    const archive = archiver("zip", { zlib: { level: 9 } });
    archive.pipe(res);

    creatives.forEach((item, index) => {
      const filename = path.basename(item.creative_url);
      const filePath = path.join(process.cwd(), "generated", filename);

      if (fs.existsSync(filePath)) {
        archive.file(filePath, { name: `creative_${index + 1}.png` });
      }
    });

    archive.finalize();
  } catch (err) {
    console.error("Download ZIP Error:", err);
    res.status(500).json({ error: "Server error while downloading ZIP" });
  }
});

export default router;
